import { eq } from "drizzle-orm";
import { db } from "@/db";
import { documents, tenders } from "@/db/schema";
import { getCurrentUser } from "@/lib/server/auth";
import { storage } from "@/lib/server/storage";

/**
 * Serves an uploaded file after checking who may see it:
 * tender documents are public once the tender is published; everything else
 * only to its owner and to admins.
 */
export async function GET(request: Request, ctx: RouteContext<"/api/files/[id]">) {
  const { id } = await ctx.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("Not found", { status: 404 });

  const doc = await db.query.documents.findFirst({ where: eq(documents.id, id) });
  if (!doc) return new Response("Not found", { status: 404 });

  let allowed = false;
  if (doc.tenderId) {
    const t = await db.query.tenders.findFirst({ where: eq(tenders.id, doc.tenderId), columns: { status: true } });
    allowed = !!t && t.status !== "draft";
  }
  if (!allowed) {
    const user = await getCurrentUser();
    allowed = !!user && (user.role === "admin" || (doc.userId !== null && doc.userId === user.id));
    if (!user) return new Response("Log in to see this file.", { status: 401 });
  }
  if (!allowed) return new Response("Not found", { status: 404 });

  let body: Buffer;
  try {
    body = await storage().get(doc.storageKey);
  } catch {
    return new Response("This file is missing from storage.", { status: 410 });
  }

  const download = new URL(request.url).searchParams.has("download");
  const inline = !download && (doc.mimeType.startsWith("image/") || doc.mimeType === "application/pdf");
  const name = encodeURIComponent(doc.originalName);
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": doc.mimeType,
      "Content-Length": String(body.length),
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${name}`,
      "Cache-Control": doc.tenderId ? "public, max-age=300" : "private, no-store",
      "X-Content-Type-Options": "nosniff",
      // Browsers won't show PDFs in a sandbox, so only images get the strict policy.
      ...(doc.mimeType.startsWith("image/") ? { "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox" } : {}),
    },
  });
}

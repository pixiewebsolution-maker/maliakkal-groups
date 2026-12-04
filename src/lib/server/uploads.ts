import "server-only";
import { randomUUID } from "node:crypto";
import { db } from "@/db";
import { documents } from "@/db/schema";
import { storage } from "./storage";
import { MAX_UPLOAD_MB } from "@/lib/portal";

type Kind = (typeof documents.$inferInsert)["kind"];

const types = [
  { mime: "application/pdf", ext: "pdf", sig: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  { mime: "image/jpeg", ext: "jpg", sig: [0xff, 0xd8, 0xff] },
  { mime: "image/png", ext: "png", sig: [0x89, 0x50, 0x4e, 0x47] },
  { mime: "image/webp", ext: "webp", sig: [0x52, 0x49, 0x46, 0x46], at8: [0x57, 0x45, 0x42, 0x50] }, // RIFF....WEBP
] as const;

/** Works out the real file type from its first bytes. The browser's claimed type is ignored. */
function sniff(buf: Buffer) {
  return types.find(
    (t) =>
      t.sig.every((b, i) => buf[i] === b) && (!("at8" in t) || t.at8.every((b, i) => buf[8 + i] === b)),
  );
}

export class UploadError extends Error {}

export function isFile(v: FormDataEntryValue | null): v is File {
  return typeof v === "object" && v !== null && "arrayBuffer" in v && v.size > 0;
}

/**
 * Checks and stores one uploaded file, then records it.
 * Only PDF, JPG, PNG and WebP up to MAX_UPLOAD_MB are accepted.
 */
export async function saveUpload(
  file: File,
  meta: {
    kind: Kind;
    userId?: string | null;
    applicationId?: string | null;
    tenderId?: string | null;
    advisorId?: string | null;
    bplId?: string | null;
    /** The signed-in user who uploaded it; null for public registration forms. */
    uploadedBy: string | null;
    label?: string | null;
    imagesOnly?: boolean;
  },
) {
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) throw new UploadError(`"${file.name}" is larger than ${MAX_UPLOAD_MB} MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  const type = sniff(buf);
  if (!type) throw new UploadError(`"${file.name}" is not a PDF, JPG, PNG or WebP file.`);
  if (meta.imagesOnly && type.mime === "application/pdf") throw new UploadError("Upload a photo (JPG, PNG or WebP).");

  const owner = meta.tenderId
    ? `tenders/${meta.tenderId}`
    : meta.advisorId
      ? `advisors/${meta.advisorId}`
      : meta.bplId
        ? `bpl/${meta.bplId}`
        : `users/${meta.userId}`;
  const key = `${owner}/${randomUUID()}.${type.ext}`;
  await storage().put(key, buf, type.mime);

  const originalName = file.name.replace(/[^\w.\- ()]+/g, "_").slice(0, 120) || `document.${type.ext}`;
  const [row] = await db
    .insert(documents)
    .values({
      kind: meta.kind,
      userId: meta.userId ?? null,
      applicationId: meta.applicationId ?? null,
      tenderId: meta.tenderId ?? null,
      advisorId: meta.advisorId ?? null,
      bplId: meta.bplId ?? null,
      label: meta.label?.slice(0, 120) || null,
      originalName,
      storageKey: key,
      mimeType: type.mime,
      size: buf.length,
      uploadedBy: meta.uploadedBy,
    })
    .returning();
  return row;
}

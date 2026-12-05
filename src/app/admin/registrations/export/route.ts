import { listRegistrations } from "@/lib/server/admin-data";
import { getCurrentUser } from "@/lib/server/auth";
import { applicantTypes, registrationStatuses, type ApplicantType } from "@/lib/portal";

const FORMULA_START = /^[=+\-@\t\r]/;
const PHONE = /^\+?\d[\d ]*$/;

const cell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
  // Quote everything, and stop text that starts like a formula from running in Excel.
  // Phone numbers such as +919847012345 are left as they are.
  const risky = FORMULA_START.test(s) && !PHONE.test(s);
  return `"${(risky ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return new Response("Not allowed", { status: 403 });
  const sp = new URL(request.url).searchParams;
  const rows = await listRegistrations({
    q: sp.get("q") || undefined,
    status: sp.get("status") || undefined,
    type: sp.get("type") || undefined,
    category: sp.get("category") || undefined,
    overdue: sp.get("overdue") || undefined,
  });
  const head = ["Registration no", "Status", "Name", "Email", "Phone", "Organisation", "Team", "Type", "Products", "Experience", "GSTIN", "State", "District", "Panchayat", "Signed up", "Submitted", "First contacted"];
  const lines = rows.map((r) =>
    [
      r.registrationNo,
      registrationStatuses[r.status]?.label,
      r.name,
      r.email,
      r.phone,
      r.organisationName,
      r.teamName,
      r.applicantType ? applicantTypes[r.applicantType as ApplicantType] : "",
      r.productCategories.join(" + "),
      r.experience,
      r.gstNumber,
      r.state,
      r.district,
      r.panchayat,
      r.createdAt,
      r.submittedAt,
      r.firstContactedAt,
    ]
      .map(cell)
      .join(","),
  );
  // The byte-order mark makes Excel open the file as UTF-8 (₹ and Malayalam names stay readable).
  const csv = "﻿" + [head.map(cell).join(","), ...lines].join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="registrations-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}

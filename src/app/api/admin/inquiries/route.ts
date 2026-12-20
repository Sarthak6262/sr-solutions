import { NextResponse } from "next/server";
import { handleAdminError, requireAdmin } from "@/lib/admin-guard";
import { getInquiries } from "@/lib/store";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const inquiries = await getInquiries();
    return NextResponse.json({ inquiries });
  } catch (err) {
    return handleAdminError(err, "Failed to load inquiries.");
  }
}

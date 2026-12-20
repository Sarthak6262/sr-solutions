import { NextResponse } from "next/server";
import { z } from "zod";
import { handleAdminError, requireAdmin } from "@/lib/admin-guard";
import { deleteInquiry, updateInquiryStatus } from "@/lib/store";

const statusSchema = z.object({
  status: z.enum(["new", "in_review", "replied", "archived"]),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);
    const parsed = statusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid inquiry status." },
        { status: 400 }
      );
    }

    await updateInquiryStatus(id, parsed.data.status);
    return NextResponse.json({ success: true });
  } catch (err) {
    return handleAdminError(err, "Failed to update inquiry.");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    await deleteInquiry(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return handleAdminError(err, "Failed to delete inquiry.");
  }
}

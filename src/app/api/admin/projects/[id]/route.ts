import { NextResponse } from "next/server";
import { handleAdminError, requireAdmin } from "@/lib/admin-guard";
import { deleteProject, updateProject } from "@/lib/store";
import { projectInputSchema, slugify } from "@/lib/validation";

const partialProjectSchema = projectInputSchema.partial();

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);
    const parsed = partialProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid project update data.",
        },
        { status: 400 }
      );
    }

    const updates = { ...parsed.data };
    if (updates.slug !== undefined) {
      updates.slug = updates.slug
        ? slugify(updates.slug)
        : updates.name
          ? slugify(updates.name)
          : undefined;
    }

    const project = await updateProject(id, updates);
    return NextResponse.json({ project });
  } catch (err) {
    return handleAdminError(err, "Failed to update project.");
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
    await deleteProject(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return handleAdminError(err, "Failed to delete project.");
  }
}

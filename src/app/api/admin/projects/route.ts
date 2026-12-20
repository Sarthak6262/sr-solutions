import { NextResponse } from "next/server";
import { handleAdminError, requireAdmin } from "@/lib/admin-guard";
import { createProject, getAllProjectsAdmin } from "@/lib/store";
import { projectInputSchema, slugify } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const projects = await getAllProjectsAdmin();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = projectInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid project parameters.",
        },
        { status: 400 }
      );
    }

    const finalSlug = parsed.data.slug || slugify(parsed.data.name);
    if (!finalSlug) {
      return NextResponse.json(
        { error: "Project slug could not be generated from the name." },
        { status: 400 }
      );
    }

    const project = await createProject({
      ...parsed.data,
      slug: finalSlug,
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    return handleAdminError(err, "Failed to create project.");
  }
}

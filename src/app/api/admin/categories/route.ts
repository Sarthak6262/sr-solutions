import { NextResponse } from "next/server";
import { handleAdminError, requireAdmin } from "@/lib/admin-guard";
import { createCategory, getCategories } from "@/lib/store";
import { categoryInputSchema, slugify } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const categories = await getCategories();
  return NextResponse.json({ categories });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = categoryInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid category payload.",
        },
        { status: 400 }
      );
    }

    const slug = slugify(parsed.data.name);
    if (!slug) {
      return NextResponse.json(
        { error: "Invalid category name." },
        { status: 400 }
      );
    }

    const category = await createCategory({
      slug,
      name: parsed.data.name,
      description: parsed.data.description,
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    return handleAdminError(err, "Failed to create category.");
  }
}

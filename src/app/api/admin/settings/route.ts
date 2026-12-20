import { NextResponse } from "next/server";
import { handleAdminError, requireAdmin } from "@/lib/admin-guard";
import { getSiteSettings, updateSiteSettings } from "@/lib/store";
import { siteSettingsSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid site settings input.",
        },
        { status: 400 }
      );
    }

    const settings = await updateSiteSettings(parsed.data);
    return NextResponse.json({ settings });
  } catch (err) {
    return handleAdminError(err, "Failed to save site settings.");
  }
}

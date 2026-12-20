import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { isAdminAuthConfigured } from "@/lib/auth";
import { isEmailServiceConfigured } from "@/lib/email";
import {
  getAllProjectsAdmin,
  getCategories,
  getInquiries,
  getSiteSettings,
} from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const [projects, categories, inquiries, settings] = await Promise.all([
    getAllProjectsAdmin(),
    getCategories(),
    getInquiries().catch(() => []),
    getSiteSettings(),
  ]);

  return NextResponse.json({
    adminEmail: auth.session.email,
    projects,
    categories,
    inquiries,
    settings,
    systemStatus: {
      supabaseConfigured: isSupabaseConfigured(),
      emailConfigured: isEmailServiceConfigured(),
      authConfigured: isAdminAuthConfigured(),
      storageMode: isSupabaseConfigured()
        ? "Supabase PostgreSQL & Storage"
        : "Local JSON Store & Local Uploads",
    },
  });
}

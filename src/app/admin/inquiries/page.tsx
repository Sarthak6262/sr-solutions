import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/auth";
import { isEmailServiceConfigured } from "@/lib/email";
import {
  getAllProjectsAdmin,
  getCategories,
  getInquiries,
  getSiteSettings,
} from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Inquiries Inbox",
  robots: { index: false, follow: false },
};

export default async function AdminInquiriesPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login?redirect=/admin/inquiries");
  }

  const [projects, categories, inquiries, settings] = await Promise.all([
    getAllProjectsAdmin(),
    getCategories(),
    getInquiries().catch(() => []),
    getSiteSettings(),
  ]);

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      initialProjects={projects}
      initialCategories={categories}
      initialInquiries={inquiries}
      initialSettings={settings}
      initialTab="inquiries"
      systemStatus={{
        supabaseConfigured: isSupabaseConfigured(),
        emailConfigured: isEmailServiceConfigured(),
        authConfigured: isAdminAuthConfigured(),
        storageMode: isSupabaseConfigured()
          ? "Supabase PostgreSQL & Storage"
          : "Local JSON Store & Local Uploads",
      }}
    />
  );
}

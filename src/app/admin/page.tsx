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
import {
  AdminDashboardClient,
  type TabKey,
} from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

const VALID_TABS: TabKey[] = [
  "overview",
  "projects",
  "categories",
  "inquiries",
  "settings",
];

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [{ tab }, projects, categories, inquiries, settings] =
    await Promise.all([
      searchParams,
      getAllProjectsAdmin(),
      getCategories(),
      getInquiries().catch(() => []),
      getSiteSettings(),
    ]);

  const initialTab: TabKey = VALID_TABS.includes(tab as TabKey)
    ? (tab as TabKey)
    : "overview";

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      initialProjects={projects}
      initialCategories={categories}
      initialInquiries={inquiries}
      initialSettings={settings}
      initialTab={initialTab}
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

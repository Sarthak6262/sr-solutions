"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  Star,
  Tags,
  Trash2,
  Upload,
  Pencil,
  X,
} from "lucide-react";
import type {
  ContactInquiry,
  InquiryStatus,
  Project,
  ProjectCategory,
  SiteSettings,
} from "@/lib/types";

interface SystemStatus {
  supabaseConfigured: boolean;
  emailConfigured: boolean;
  authConfigured: boolean;
  storageMode: string;
}

interface AdminDashboardClientProps {
  adminEmail: string;
  initialProjects: Project[];
  initialCategories: ProjectCategory[];
  initialInquiries: ContactInquiry[];
  initialSettings: SiteSettings;
  systemStatus: SystemStatus;
  initialTab?: TabKey;
}

export type TabKey =
  | "overview"
  | "projects"
  | "categories"
  | "inquiries"
  | "settings";

interface ProjectFormState {
  id?: string;
  name: string;
  slug: string;
  categorySlug: string;
  shortDescription: string;
  overview: string;
  clientOrType: string;
  objectivesText: string;
  challengesText: string;
  solution: string;
  technologiesText: string;
  imageUrl: string;
  screenshotsText: string;
  liveUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  isDemo: boolean;
  sortOrder: number;
}

function emptyProjectForm(defaultCategorySlug: string): ProjectFormState {
  return {
    name: "",
    slug: "",
    categorySlug: defaultCategorySlug,
    shortDescription: "",
    overview: "",
    clientOrType: "Client Project",
    objectivesText: "",
    challengesText: "",
    solution: "",
    technologiesText: "Next.js, React, TypeScript, Tailwind CSS",
    imageUrl: "/images/projects/corporate-business-website.svg",
    screenshotsText: "",
    liveUrl: "",
    isFeatured: false,
    isPublished: true,
    isDemo: false,
    sortOrder: 50,
  };
}

function projectToForm(project: Project): ProjectFormState {
  return {
    id: project.id,
    name: project.name,
    slug: project.slug,
    categorySlug: project.categorySlug,
    shortDescription: project.shortDescription,
    overview: project.overview,
    clientOrType: project.clientOrType,
    objectivesText: project.objectives.join("\n"),
    challengesText: project.challenges.join("\n"),
    solution: project.solution,
    technologiesText: project.technologies.join(", "),
    imageUrl: project.imageUrl,
    screenshotsText: project.screenshots.join("\n"),
    liveUrl: project.liveUrl,
    isFeatured: project.isFeatured,
    isPublished: project.isPublished,
    isDemo: project.isDemo,
    sortOrder: project.sortOrder,
  };
}

export function AdminDashboardClient({
  adminEmail,
  initialProjects,
  initialCategories,
  initialInquiries,
  initialSettings,
  systemStatus,
  initialTab = "overview",
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [categories, setCategories] =
    useState<ProjectCategory[]>(initialCategories);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(initialInquiries);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [inquiryFilter, setInquiryFilter] = useState<"all" | InquiryStatus>("all");
  const [inquirySearch, setInquirySearch] = useState("");
  const [refreshingInquiries, setRefreshingInquiries] = useState(false);

  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [editingForm, setEditingForm] = useState<ProjectFormState | null>(null);
  const [savingProject, setSavingProject] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);

  const [savingSettings, setSavingSettings] = useState(false);

  function notify(type: "success" | "error", text: string) {
    setBanner({ type, text });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editingForm) return;
    setUploadingImage(true);
    setBanner(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        notify("error", data.error || "Image upload failed.");
        return;
      }

      setEditingForm((prev) =>
        prev
          ? {
              ...prev,
              imageUrl: data.url!,
              screenshotsText: prev.screenshotsText
                ? `${prev.screenshotsText}\n${data.url!}`
                : data.url!,
            }
          : null
      );
      notify("success", "Image uploaded and attached to project.");
    } catch {
      notify("error", "Network error uploading image.");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  }

  async function handleSaveProject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingForm) return;
    setSavingProject(true);
    setBanner(null);

    const payload = {
      name: editingForm.name,
      slug: editingForm.slug || undefined,
      categorySlug: editingForm.categorySlug,
      shortDescription: editingForm.shortDescription,
      overview: editingForm.overview,
      clientOrType: editingForm.clientOrType,
      objectives: editingForm.objectivesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      challenges: editingForm.challengesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      solution: editingForm.solution,
      technologies: editingForm.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      imageUrl: editingForm.imageUrl,
      screenshots: editingForm.screenshotsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      liveUrl: editingForm.liveUrl,
      isFeatured: editingForm.isFeatured,
      isPublished: editingForm.isPublished,
      isDemo: editingForm.isDemo,
      sortOrder: Number(editingForm.sortOrder) || 50,
    };

    try {
      const isEdit = Boolean(editingForm.id);
      const url = isEdit
        ? `/api/admin/projects/${editingForm.id}`
        : "/api/admin/projects";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        project?: Project;
        error?: string;
      };

      if (!res.ok || !data.project) {
        notify("error", data.error || "Failed to save project.");
        return;
      }

      if (isEdit) {
        setProjects((prev) =>
          prev.map((p) => (p.id === data.project!.id ? data.project! : p))
        );
        notify("success", `Updated "${data.project.name}".`);
      } else {
        setProjects((prev) => [data.project!, ...prev]);
        notify("success", `Created "${data.project.name}".`);
      }
      setEditingForm(null);
      router.refresh();
    } catch {
      notify("error", "Network error saving project.");
    } finally {
      setSavingProject(false);
    }
  }

  async function toggleProjectFlag(
    project: Project,
    field: "isPublished" | "isFeatured"
  ) {
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !project[field] }),
      });
      const data = (await res.json()) as { project?: Project; error?: string };
      if (!res.ok || !data.project) {
        notify("error", data.error || "Unable to update project.");
        return;
      }
      setProjects((prev) =>
        prev.map((p) => (p.id === data.project!.id ? data.project! : p))
      );
      notify(
        "success",
        `Updated "${data.project.name}" ${field === "isPublished" ? "visibility" : "featured status"}.`
      );
      router.refresh();
    } catch {
      notify("error", "Network error updating project.");
    }
  }

  async function handleDeleteProject(project: Project) {
    if (!window.confirm(`Delete project "${project.name}" permanently?`)) {
      return;
    }
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        notify("error", data.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      notify("success", `Deleted "${project.name}".`);
      router.refresh();
    } catch {
      notify("error", "Network error deleting project.");
    }
  }

  async function handleCreateCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setSavingCategory(true);
    setBanner(null);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCatName, description: newCatDesc }),
      });
      const data = (await res.json()) as {
        category?: ProjectCategory;
        error?: string;
      };
      if (!res.ok || !data.category) {
        notify("error", data.error || "Failed to create category.");
        return;
      }
      setCategories((prev) => [...prev, data.category!]);
      setNewCatName("");
      setNewCatDesc("");
      notify("success", `Added category "${data.category.name}".`);
      router.refresh();
    } catch {
      notify("error", "Network error creating category.");
    } finally {
      setSavingCategory(false);
    }
  }

  async function handleDeleteCategory(category: ProjectCategory) {
    if (!window.confirm(`Delete category "${category.name}"?`)) return;
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/categories/${category.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        notify("error", data.error || "Cannot delete category.");
        return;
      }
      setCategories((prev) => prev.filter((c) => c.id !== category.id));
      notify("success", `Deleted category "${category.name}".`);
      router.refresh();
    } catch {
      notify("error", "Network error deleting category.");
    }
  }

  async function handleInquiryStatus(id: string, status: InquiryStatus) {
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        notify("error", data.error || "Failed to update inquiry status.");
        return;
      }
      setInquiries((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status } : i))
      );
      notify("success", "Inquiry status updated.");
    } catch {
      notify("error", "Network error updating inquiry.");
    }
  }

  async function handleRefreshInquiries() {
    setRefreshingInquiries(true);
    setBanner(null);
    try {
      const res = await fetch("/api/admin/inquiries");
      const data = (await res.json()) as {
        inquiries?: ContactInquiry[];
        error?: string;
      };
      if (!res.ok || !data.inquiries) {
        notify("error", data.error || "Unable to refresh inquiries.");
        return;
      }
      setInquiries(data.inquiries);
      notify("success", `Loaded ${data.inquiries.length} inquiries.`);
    } catch {
      notify("error", "Network error refreshing inquiries.");
    } finally {
      setRefreshingInquiries(false);
    }
  }

  async function handleDeleteInquiry(id: string) {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        notify("error", data.error || "Failed to delete inquiry.");
        return;
      }
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      notify("success", "Inquiry removed.");
    } catch {
      notify("error", "Network error removing inquiry.");
    }
  }

  async function handleSaveSettings(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSavingSettings(true);
    setBanner(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = (await res.json()) as {
        settings?: SiteSettings;
        error?: string;
      };
      if (!res.ok || !data.settings) {
        notify("error", data.error || "Failed to save settings.");
        return;
      }
      setSettings(data.settings);
      notify("success", "Site & contact settings saved.");
      router.refresh();
    } catch {
      notify("error", "Network error saving settings.");
    } finally {
      setSavingSettings(false);
    }
  }

  const publishedCount = projects.filter((p) => p.isPublished).length;
  const demoCount = projects.filter((p) => p.isDemo).length;
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const filteredInquiries = inquiries.filter((inq) => {
    if (inquiryFilter !== "all" && inq.status !== inquiryFilter) return false;
    const q = inquirySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      inq.fullName.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      inq.phone.toLowerCase().includes(q) ||
      inq.service.toLowerCase().includes(q) ||
      inq.description.toLowerCase().includes(q)
    );
  });

  function formatWaLink(phone: string, text: string) {
    const digits = phone.replace(/\D/g, "");
    const normalized = digits.length === 10 ? `91${digits}` : digits;
    return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
  }

  function statusBadgeStyle(status: InquiryStatus) {
    switch (status) {
      case "new":
        return "bg-orange-50 text-[#F97316] border-orange-200";
      case "in_review":
        return "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]";
      case "replied":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "archived":
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  }

  const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "projects", label: "Projects", icon: FolderKanban },
    { key: "categories", label: "Categories", icon: Tags },
    { key: "inquiries", label: "Inquiries", icon: Inbox },
    { key: "settings", label: "Site & Contact", icon: Settings },
  ];

  const inputClass =
    "w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15";

  return (
    <div className="min-h-[85vh] bg-[#F8FAFC] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E4E7EC] pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              SR SOLUTIONS // ADMIN PORTAL
            </p>
            <h1 className="font-display text-3xl font-bold uppercase text-[#101828] mt-1">
              Portfolio &amp; Content Manager
            </h1>
            <p className="text-xs text-[#667085] mt-1">
              Signed in as{" "}
              <span className="font-semibold text-[#101828]">{adminEmail}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="rounded-lg border border-[#E4E7EC] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#101828] shadow-2xs hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              View Live Portfolio
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E4E7EC] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#667085] shadow-2xs hover:border-red-300 hover:text-red-600 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Status Notification */}
        {banner && (
          <div
            role="alert"
            className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-sm ${
              banner.type === "success"
                ? "border-[#BFDBFE] bg-[#EFF6FF] text-[#101828]"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {banner.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
              )}
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              aria-label="Dismiss notification"
              className="text-xs opacity-70 hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E4E7EC] pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wider border transition-colors ${
                  active
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm shadow-blue-600/20"
                    : "bg-white text-[#667085] border-[#E4E7EC] hover:text-[#101828] hover:border-[#2563EB]/50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {tab.key === "inquiries" && newInquiriesCount > 0 && (
                  <span className="rounded-full bg-[#F97316] px-1.5 py-0.5 text-[10px] text-white">
                    {newInquiriesCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Published Projects",
                  value: publishedCount,
                  sub: `${projects.length} total entries`,
                  accent: "text-[#2563EB]",
                },
                {
                  label: "Demo Placeholders",
                  value: demoCount,
                  sub: "Replace or edit anytime",
                  accent: "text-[#7C3AED]",
                },
                {
                  label: "Project Categories",
                  value: categories.length,
                  sub: "Portfolio taxonomy",
                  accent: "text-[#06B6D4]",
                },
                {
                  label: "Contact Inquiries",
                  value: inquiries.length,
                  sub: `${newInquiriesCount} awaiting review`,
                  accent: "text-[#F97316]",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-2xs"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                    {stat.label}
                  </p>
                  <p className={`mt-2 font-display text-4xl font-bold ${stat.accent}`}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#667085]">{stat.sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
              <h2 className="font-display text-lg font-bold uppercase text-[#101828]">
                Backend &amp; Deployment Integration Status
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm">
                <div className="rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-4">
                  <p className="text-xs font-bold uppercase text-[#667085]">
                    Data &amp; Image Storage
                  </p>
                  <p className="mt-1 font-semibold text-[#2563EB]">
                    {systemStatus.storageMode}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-4">
                  <p className="text-xs font-bold uppercase text-[#667085]">
                    Email Notifications (SMTP / Resend)
                  </p>
                  <p
                    className={`mt-1 font-semibold ${
                      systemStatus.emailConfigured
                        ? "text-[#2563EB]"
                        : "text-amber-600"
                    }`}
                  >
                    {systemStatus.emailConfigured
                      ? "Configured & Active"
                      : "Not configured (inquiries saved to dashboard)"}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-4">
                  <p className="text-xs font-bold uppercase text-[#667085]">
                    Admin Auth Guard
                  </p>
                  <p className="mt-1 font-semibold text-[#2563EB]">
                    {systemStatus.authConfigured
                      ? "Configured (HTTP-Only JWT)"
                      : "Missing credentials"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className="btn-electric inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold uppercase tracking-wider"
              >
                <Inbox className="h-4 w-4" />
                <span>
                  Open Inquiries Inbox ({newInquiriesCount} New)
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("projects");
                  setEditingForm(
                    emptyProjectForm(categories[0]?.slug || "websites")
                  );
                }}
                className="btn-brand-gradient inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold uppercase tracking-wider"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Portfolio Project</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("settings")}
                className="rounded-lg border border-[#E4E7EC] bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#101828] shadow-2xs hover:border-[#2563EB]"
              >
                Edit Contact &amp; Brand Details
              </button>
            </div>

            {/* Recent Inquiries Preview on Overview */}
            <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold uppercase text-[#101828]">
                    Latest Received Inquiries
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Newest leads submitted via the website contact form.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED]"
                >
                  Manage All ({inquiries.length}) →
                </button>
              </div>

              {inquiries.length === 0 ? (
                <p className="rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-5 text-sm text-[#667085]">
                  No inquiries received yet. New contact form submissions will
                  appear here immediately.
                </p>
              ) : (
                <div className="space-y-3">
                  {inquiries.slice(0, 3).map((inq) => (
                    <div
                      key={inq.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-sm font-bold text-[#101828]">
                            {inq.fullName}
                          </span>
                          <span
                            className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${statusBadgeStyle(
                              inq.status
                            )}`}
                          >
                            {inq.status.replace("_", " ")}
                          </span>
                          <span className="text-xs font-semibold text-[#2563EB]">
                            {inq.service}
                          </span>
                        </div>
                        <p className="text-xs text-[#667085] line-clamp-1">
                          {inq.email} • {inq.phone} — {inq.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab("inquiries")}
                        className="shrink-0 rounded-lg border border-[#E4E7EC] bg-white px-3 py-1.5 text-xs font-bold text-[#101828] hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        Review
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                Manage Portfolio Projects ({projects.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setEditingForm(
                    emptyProjectForm(categories[0]?.slug || "websites")
                  )
                }
                className="btn-brand-gradient inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </button>
            </div>

            {/* Project Editor Drawer / Form */}
            {editingForm && (
              <form
                onSubmit={handleSaveProject}
                className="rounded-2xl border border-[#BFDBFE] bg-white p-6 sm:p-8 shadow-md space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-4">
                  <h3 className="font-display text-lg font-bold uppercase text-[#101828]">
                    {editingForm.id ? "Edit Project" : "Create New Project"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingForm(null)}
                    className="text-xs font-bold uppercase text-[#667085] hover:text-[#101828]"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Project Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingForm.name}
                      onChange={(e) =>
                        setEditingForm({ ...editingForm, name: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      URL Slug (optional — auto-generated)
                    </label>
                    <input
                      type="text"
                      value={editingForm.slug}
                      onChange={(e) =>
                        setEditingForm({ ...editingForm, slug: e.target.value })
                      }
                      placeholder="my-project-slug"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Category *
                    </label>
                    <select
                      value={editingForm.categorySlug}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          categorySlug: e.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Client / Project Type
                    </label>
                    <input
                      type="text"
                      value={editingForm.clientOrType}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          clientOrType: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={editingForm.sortOrder}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          sortOrder: Number(e.target.value),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-[#101828]">
                    Short Description *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editingForm.shortDescription}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        shortDescription: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Project Overview
                    </label>
                    <textarea
                      rows={3}
                      value={editingForm.overview}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          overview: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Solution Architecture
                    </label>
                    <textarea
                      rows={3}
                      value={editingForm.solution}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          solution: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Objectives (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={editingForm.objectivesText}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          objectivesText: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Challenges (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={editingForm.challengesText}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          challengesText: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Technologies Used (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={editingForm.technologiesText}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          technologiesText: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#101828]">
                      Live Demo URL (optional)
                    </label>
                    <input
                      type="url"
                      value={editingForm.liveUrl}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          liveUrl: e.target.value,
                        })
                      }
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Image Upload & URL */}
                <div className="rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-4 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase text-[#101828]">
                        Project Cover Image *
                      </p>
                      <p className="text-xs text-[#667085]">
                        Upload PNG, JPEG, WEBP, or SVG (max 5 MB) or paste an
                        image path/URL.
                      </p>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors">
                      {uploadingImage ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      <span>
                        {uploadingImage ? "Uploading..." : "Upload Image"}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <input
                    type="text"
                    required
                    value={editingForm.imageUrl}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        imageUrl: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#E4E7EC] bg-white px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#2563EB] focus:outline-none"
                  />

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#667085]">
                      Additional Screenshot URLs (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={editingForm.screenshotsText}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          screenshotsText: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-[#E4E7EC] bg-white px-3.5 py-2 text-xs text-[#101828] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Visibility & Status Checkboxes */}
                <div className="flex flex-wrap gap-6 pt-1 text-sm text-[#101828]">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingForm.isPublished}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          isPublished: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                    <span>Published (visible on website)</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingForm.isFeatured}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          isFeatured: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                    <span>Featured Project</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingForm.isDemo}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          isDemo: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#7C3AED]"
                    />
                    <span>Mark as Demo Concept</span>
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-[#E4E7EC]">
                  <button
                    type="button"
                    onClick={() => setEditingForm(null)}
                    className="rounded-lg border border-[#E4E7EC] px-5 py-2.5 text-xs font-bold uppercase text-[#667085] hover:text-[#101828]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingProject}
                    className="btn-electric inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-xs font-bold uppercase tracking-wider disabled:opacity-60"
                  >
                    {savingProject && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>
                      {editingForm.id ? "Save Changes" : "Create Project"}
                    </span>
                  </button>
                </div>
              </form>
            )}

            {/* Projects Cards */}
            <div className="grid grid-cols-1 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-[#E4E7EC] bg-white p-4 sm:p-5 shadow-2xs"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E4E7EC] bg-[#F8FAFC]">
                      <Image
                        src={project.imageUrl}
                        alt={project.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold uppercase text-[#101828]">
                          {project.name}
                        </h3>
                        <span className="rounded bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 text-[10px] font-bold uppercase text-[#2563EB]">
                          {project.categoryName}
                        </span>
                        {project.isDemo && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#F5F3FF] border border-[#DDD6FE] px-2 py-0.5 text-[10px] font-semibold text-[#7C3AED]">
                            <Sparkles className="h-2.5 w-2.5" />
                            Demo
                          </span>
                        )}
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                            project.isPublished
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          {project.isPublished ? "Published" : "Draft"}
                        </span>
                      </div>
                      <p className="text-xs text-[#667085] line-clamp-1">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleProjectFlag(project, "isFeatured")}
                      title="Toggle featured"
                      className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        project.isFeatured
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]"
                          : "border-[#E4E7EC] bg-[#F8FAFC] text-[#667085] hover:text-[#101828]"
                      }`}
                    >
                      <Star className="h-3.5 w-3.5" />
                      <span>Featured</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleProjectFlag(project, "isPublished")}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#101828] hover:border-[#2563EB]"
                    >
                      {project.isPublished ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Unpublish</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Publish</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingForm(projectToForm(project))}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#101828] hover:border-[#2563EB]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-red-600 hover:border-red-300 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleCreateCategory}
              className="lg:col-span-5 rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-2xs space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold uppercase text-[#101828]">
                Add Category
              </h2>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Mobile Apps"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                disabled={savingCategory}
                className="btn-electric w-full rounded-lg py-3 text-xs font-bold uppercase tracking-wider"
              >
                {savingCategory ? "Saving..." : "Create Category"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#E4E7EC] bg-white p-5 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold uppercase text-[#101828]">
                        {cat.name}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#2563EB]">
                        /{cat.slug}
                      </span>
                    </div>
                    {cat.description && (
                      <p className="mt-1 text-xs text-[#667085]">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat)}
                    className="rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-red-600 hover:border-red-300 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: INQUIRIES */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                  Contact Inquiries Inbox ({inquiries.length})
                </h2>
                <p className="text-xs text-[#667085]">
                  {newInquiriesCount} new unread{" "}
                  {newInquiriesCount === 1 ? "inquiry" : "inquiries"} awaiting
                  response.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRefreshInquiries}
                disabled={refreshingInquiries}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E7EC] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#101828] shadow-2xs hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${
                    refreshingInquiries ? "animate-spin" : ""
                  }`}
                />
                <span>Refresh Inbox</span>
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-4 shadow-2xs">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: "all", label: `All (${inquiries.length})` },
                    {
                      key: "new",
                      label: `New (${inquiries.filter((i) => i.status === "new").length})`,
                    },
                    {
                      key: "in_review",
                      label: `In Review (${inquiries.filter((i) => i.status === "in_review").length})`,
                    },
                    {
                      key: "replied",
                      label: `Replied (${inquiries.filter((i) => i.status === "replied").length})`,
                    },
                    {
                      key: "archived",
                      label: `Archived (${inquiries.filter((i) => i.status === "archived").length})`,
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setInquiryFilter(item.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-colors ${
                      inquiryFilter === item.key
                        ? "bg-[#2563EB] text-white border-[#2563EB]"
                        : "bg-[#F8FAFC] text-[#667085] border-[#E4E7EC] hover:text-[#101828]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                <input
                  type="search"
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  placeholder="Search name, email, phone..."
                  className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] pl-9 pr-3 py-2 text-xs text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-10 text-center text-sm text-[#667085]">
                {inquiries.length === 0
                  ? "No inquiries received yet. Submissions from the website contact form will appear here."
                  : "No inquiries match your selected filter or search."}
              </div>
            ) : (
              filteredInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-2xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E4E7EC] pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold uppercase text-[#101828]">
                          {inq.fullName}
                        </h3>
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusBadgeStyle(
                            inq.status
                          )}`}
                        >
                          {inq.status.replace("_", " ")}
                        </span>
                        <span className="font-mono text-[11px] text-[#667085]">
                          {inq.id}
                        </span>
                      </div>
                      <p className="text-xs text-[#667085]">
                        {inq.email} • {inq.phone} •{" "}
                        <span className="font-semibold text-[#2563EB]">
                          {inq.service}
                        </span>
                        {inq.budget ? ` • Budget: ${inq.budget}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Status for ${inq.fullName}`}
                        value={inq.status}
                        onChange={(e) =>
                          handleInquiryStatus(
                            inq.id,
                            e.target.value as InquiryStatus
                          )
                        }
                        className="rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#101828]"
                      >
                        <option value="new">New</option>
                        <option value="in_review">In Review</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-1.5 text-red-600 hover:border-red-300 hover:bg-red-50"
                        aria-label="Delete inquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#101828] whitespace-pre-wrap">
                    {inq.description}
                  </p>

                  {/* Direct Reply Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E4E7EC]">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${inq.email}?subject=${encodeURIComponent(
                          `Re: Your ${inq.service} Inquiry — SR SOLUTIONS`
                        )}`}
                        onClick={() => {
                          if (inq.status === "new") {
                            void handleInquiryStatus(inq.id, "replied");
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1.5 text-xs font-bold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Reply by Email</span>
                      </a>
                      <a
                        href={formatWaLink(
                          inq.phone,
                          `Hi ${inq.fullName}, thank you for contacting SR SOLUTIONS regarding ${inq.service}. Let's discuss your requirements!`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${inq.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#101828] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Call</span>
                      </a>
                    </div>

                    <div className="flex items-center gap-4 text-[11px] text-[#667085]">
                      <span>
                        Submitted: {new Date(inq.createdAt).toLocaleString()}
                      </span>
                      <span>
                        Email Alert:{" "}
                        {inq.emailDelivered ? "Delivered" : "Dashboard Only"}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 5: SITE & CONTACT SETTINGS */}
        {activeTab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 shadow-2xs space-y-6"
          >
            <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
              Site Content, Contact Info &amp; Social Links
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Business Email
                </label>
                <input
                  type="email"
                  required
                  value={settings.businessEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, businessEmail: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Business Phone
                </label>
                <input
                  type="text"
                  required
                  value={settings.businessPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, businessPhone: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Business Location
                </label>
                <input
                  type="text"
                  required
                  value={settings.businessLocation}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      businessLocation: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { key: "linkedinUrl", label: "LinkedIn URL" },
                { key: "instagramUrl", label: "Instagram URL" },
                { key: "facebookUrl", label: "Facebook URL" },
                { key: "githubUrl", label: "GitHub URL" },
                { key: "xUrl", label: "X / Twitter URL" },
              ].map((social) => (
                <div key={social.key} className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-[#101828]">
                    {social.label}
                  </label>
                  <input
                    type="url"
                    value={settings[social.key as keyof SiteSettings]}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        [social.key]: e.target.value,
                      })
                    }
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-2 border-t border-[#E4E7EC]">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Hero Upper Label
                </label>
                <input
                  type="text"
                  required
                  value={settings.heroEyebrow}
                  onChange={(e) =>
                    setSettings({ ...settings, heroEyebrow: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase text-[#101828]">
                  Hero Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={settings.heroDescription}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      heroDescription: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-[#101828]">
                    CTA Banner Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.ctaHeadline}
                    onChange={(e) =>
                      setSettings({ ...settings, ctaHeadline: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-[#101828]">
                    CTA Banner Description
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.ctaDescription}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        ctaDescription: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingSettings}
                className="btn-electric inline-flex items-center gap-2 rounded-lg px-7 py-3 text-xs font-bold uppercase tracking-wider"
              >
                {savingSettings && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Save Settings</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

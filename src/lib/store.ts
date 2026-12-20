import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { DEFAULT_SITE_SETTINGS, SEED_DATABASE } from "./seed-data";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase";
import type {
  ContactInquiry,
  DatabaseState,
  InquiryStatus,
  Project,
  ProjectCategory,
  SiteSettings,
} from "./types";

const BUNDLED_DB_PATH = path.join(process.cwd(), "data", "sr-solutions-db.json");
const LOCAL_DB_DIR =
  process.env.DATA_DIR?.trim()
    ? path.resolve(process.env.DATA_DIR.trim())
    : path.join(process.cwd(), "data");
const LOCAL_DB_PATH = path.join(LOCAL_DB_DIR, "sr-solutions-db.json");

export class StorageConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageConfigurationError";
  }
}

function cloneSeed(): DatabaseState {
  return JSON.parse(JSON.stringify(SEED_DATABASE)) as DatabaseState;
}

async function loadBundledSeedOrDefault(): Promise<DatabaseState> {
  if (BUNDLED_DB_PATH !== LOCAL_DB_PATH) {
    try {
      const raw = await fs.readFile(BUNDLED_DB_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<DatabaseState>;
      return {
        categories: parsed.categories ?? cloneSeed().categories,
        projects: parsed.projects ?? cloneSeed().projects,
        inquiries: parsed.inquiries ?? [],
        settings: { ...DEFAULT_SITE_SETTINGS, ...(parsed.settings ?? {}) },
      };
    } catch {
      // Fall back to static seed if bundled snapshot is absent
    }
  }
  return cloneSeed();
}

async function readLocalDb(): Promise<DatabaseState> {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    return {
      categories: parsed.categories ?? cloneSeed().categories,
      projects: parsed.projects ?? cloneSeed().projects,
      inquiries: parsed.inquiries ?? [],
      settings: { ...DEFAULT_SITE_SETTINGS, ...(parsed.settings ?? {}) },
    };
  } catch {
    const initial = await loadBundledSeedOrDefault();
    try {
      await fs.mkdir(LOCAL_DB_DIR, { recursive: true });
      await fs.writeFile(
        LOCAL_DB_PATH,
        JSON.stringify(initial, null, 2),
        "utf-8"
      );
    } catch {
      // Read-only filesystem (e.g. serverless without Supabase); return initial seed for reads
    }
    return initial;
  }
}

async function writeLocalDb(state: DatabaseState): Promise<void> {
  try {
    await fs.mkdir(LOCAL_DB_DIR, { recursive: true });
    await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    throw new StorageConfigurationError(
      "Persistent database storage is not configured for write operations in this environment. Configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }
}

function mapSupabaseProject(row: Record<string, unknown>): Project {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    categorySlug: String(row.category_slug),
    categoryName: String(row.category_name),
    shortDescription: String(row.short_description),
    overview: String(row.overview ?? ""),
    clientOrType: String(row.client_or_type ?? ""),
    objectives: Array.isArray(row.objectives)
      ? row.objectives.map(String)
      : [],
    challenges: Array.isArray(row.challenges)
      ? row.challenges.map(String)
      : [],
    solution: String(row.solution ?? ""),
    technologies: Array.isArray(row.technologies)
      ? row.technologies.map(String)
      : [],
    imageUrl: String(row.image_url),
    screenshots: Array.isArray(row.screenshots)
      ? row.screenshots.map(String)
      : [],
    liveUrl: String(row.live_url ?? ""),
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    isDemo: Boolean(row.is_demo),
    sortOrder: Number(row.sort_order ?? 100),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function toSupabaseProjectRow(project: Project) {
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    category_slug: project.categorySlug,
    category_name: project.categoryName,
    short_description: project.shortDescription,
    overview: project.overview,
    client_or_type: project.clientOrType,
    objectives: project.objectives,
    challenges: project.challenges,
    solution: project.solution,
    technologies: project.technologies,
    image_url: project.imageUrl,
    screenshots: project.screenshots,
    live_url: project.liveUrl,
    is_featured: project.isFeatured,
    is_published: project.isPublished,
    is_demo: project.isDemo,
    sort_order: project.sortOrder,
    created_at: project.createdAt,
    updated_at: project.updatedAt,
  };
}

async function ensureSupabaseSeeded(): Promise<void> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;

  const { count: catCount, error: catErr } = await supabase
    .from("categories")
    .select("*", { count: "exact", head: true });

  if (catErr) return;

  if ((catCount ?? 0) === 0) {
    await supabase.from("categories").insert(SEED_DATABASE.categories);
  }

  const { count: projCount } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true });

  if ((projCount ?? 0) === 0) {
    await supabase
      .from("projects")
      .insert(SEED_DATABASE.projects.map(toSupabaseProjectRow));
  }

  const { data: existingSettings } = await supabase
    .from("site_settings")
    .select("id")
    .eq("id", "default")
    .maybeSingle();

  if (!existingSettings) {
    await supabase.from("site_settings").insert({
      id: "default",
      business_email: DEFAULT_SITE_SETTINGS.businessEmail,
      business_phone: DEFAULT_SITE_SETTINGS.businessPhone,
      business_location: DEFAULT_SITE_SETTINGS.businessLocation,
      instagram_url: DEFAULT_SITE_SETTINGS.instagramUrl,
      linkedin_url: DEFAULT_SITE_SETTINGS.linkedinUrl,
      facebook_url: DEFAULT_SITE_SETTINGS.facebookUrl,
      github_url: DEFAULT_SITE_SETTINGS.githubUrl,
      x_url: DEFAULT_SITE_SETTINGS.xUrl,
      hero_eyebrow: DEFAULT_SITE_SETTINGS.heroEyebrow,
      hero_description: DEFAULT_SITE_SETTINGS.heroDescription,
      cta_headline: DEFAULT_SITE_SETTINGS.ctaHeadline,
      cta_description: DEFAULT_SITE_SETTINGS.ctaDescription,
      updated_at: DEFAULT_SITE_SETTINGS.updatedAt,
    });
  }
}

// ============================================================================
// CATEGORIES
// ============================================================================

export async function getCategories(): Promise<ProjectCategory[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("name", { ascending: true });
    if (!error && data) {
      return data as ProjectCategory[];
    }
  }
  const db = await readLocalDb();
  return db.categories;
}

export async function createCategory(input: {
  slug: string;
  name: string;
  description: string;
}): Promise<ProjectCategory> {
  const newCategory: ProjectCategory = {
    id: `cat-${crypto.randomUUID().slice(0, 8)}`,
    slug: input.slug,
    name: input.name,
    description: input.description,
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("categories")
      .insert(newCategory)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ProjectCategory;
  }

  const db = await readLocalDb();
  if (db.categories.some((c) => c.slug === input.slug)) {
    throw new Error("A category with this slug already exists.");
  }
  db.categories.push(newCategory);
  await writeLocalDb(db);
  return newCategory;
}

export async function deleteCategory(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { data: cat } = await supabase
      .from("categories")
      .select("slug")
      .eq("id", id)
      .single();
    if (cat) {
      const { count } = await supabase
        .from("projects")
        .select("*", { count: "exact", head: true })
        .eq("category_slug", cat.slug);
      if ((count ?? 0) > 0) {
        throw new Error(
          "Cannot delete a category that still has projects assigned to it."
        );
      }
    }
    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const db = await readLocalDb();
  const target = db.categories.find((c) => c.id === id);
  if (!target) throw new Error("Category not found.");
  if (db.projects.some((p) => p.categorySlug === target.slug)) {
    throw new Error(
      "Cannot delete a category that still has projects assigned to it."
    );
  }
  db.categories = db.categories.filter((c) => c.id !== id);
  await writeLocalDb(db);
}

// ============================================================================
// PROJECTS
// ============================================================================

export async function getPublicProjects(): Promise<Project[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map((row) =>
        mapSupabaseProject(row as Record<string, unknown>)
      );
    }
  }
  const db = await readLocalDb();
  return db.projects
    .filter((p) => p.isPublished)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map((row) =>
        mapSupabaseProject(row as Record<string, unknown>)
      );
    }
  }
  const db = await readLocalDb();
  return [...db.projects].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getProjectBySlug(
  slug: string,
  includeUnpublished = false
): Promise<Project | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const supabase = getSupabaseAdmin()!;
    let query = supabase.from("projects").select("*").eq("slug", slug);
    if (!includeUnpublished) {
      query = query.eq("is_published", true);
    }
    const { data, error } = await query.maybeSingle();
    if (!error && data) {
      return mapSupabaseProject(data as Record<string, unknown>);
    }
    return null;
  }

  const db = await readLocalDb();
  const project = db.projects.find((p) => p.slug === slug);
  if (!project) return null;
  if (!includeUnpublished && !project.isPublished) return null;
  return project;
}

export async function createProject(
  input: Omit<Project, "id" | "createdAt" | "updatedAt" | "categoryName">
): Promise<Project> {
  const categories = await getCategories();
  const matchedCat = categories.find((c) => c.slug === input.categorySlug);
  const categoryName = matchedCat?.name || input.categorySlug;

  const now = new Date().toISOString();
  const project: Project = {
    ...input,
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    categoryName,
    screenshots:
      input.screenshots.length > 0 ? input.screenshots : [input.imageUrl],
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("projects")
      .insert(toSupabaseProjectRow(project))
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapSupabaseProject(data as Record<string, unknown>);
  }

  const db = await readLocalDb();
  let uniqueSlug = project.slug;
  if (db.projects.some((p) => p.slug === uniqueSlug)) {
    uniqueSlug = `${uniqueSlug}-${crypto.randomUUID().slice(0, 4)}`;
    project.slug = uniqueSlug;
  }
  db.projects.push(project);
  await writeLocalDb(db);
  return project;
}

export async function updateProject(
  id: string,
  updates: Partial<Omit<Project, "id" | "createdAt">>
): Promise<Project> {
  const categories = await getCategories();

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { data: existing, error: fetchErr } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();
    if (fetchErr || !existing) throw new Error("Project not found.");
    const current = mapSupabaseProject(existing as Record<string, unknown>);
    const nextCatSlug = updates.categorySlug ?? current.categorySlug;
    const nextCatName =
      categories.find((c) => c.slug === nextCatSlug)?.name ??
      current.categoryName;

    const merged: Project = {
      ...current,
      ...updates,
      categorySlug: nextCatSlug,
      categoryName: nextCatName,
      updatedAt: new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from("projects")
      .update(toSupabaseProjectRow(merged))
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return mapSupabaseProject(data as Record<string, unknown>);
  }

  const db = await readLocalDb();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Project not found.");
  const current = db.projects[idx];
  const nextCatSlug = updates.categorySlug ?? current.categorySlug;
  const nextCatName =
    categories.find((c) => c.slug === nextCatSlug)?.name ??
    current.categoryName;

  const updated: Project = {
    ...current,
    ...updates,
    categorySlug: nextCatSlug,
    categoryName: nextCatName,
    updatedAt: new Date().toISOString(),
  };
  db.projects[idx] = updated;
  await writeLocalDb(db);
  return updated;
}

export async function deleteProject(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const db = await readLocalDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === before) {
    throw new Error("Project not found.");
  }
  await writeLocalDb(db);
}

// ============================================================================
// SITE SETTINGS
// ============================================================================

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();
    if (!error && data) {
      return {
        businessEmail: String(
          data.business_email || DEFAULT_SITE_SETTINGS.businessEmail
        ),
        businessPhone: String(
          data.business_phone || DEFAULT_SITE_SETTINGS.businessPhone
        ),
        businessLocation: String(
          data.business_location || DEFAULT_SITE_SETTINGS.businessLocation
        ),
        instagramUrl: String(data.instagram_url ?? ""),
        linkedinUrl: String(data.linkedin_url ?? ""),
        facebookUrl: String(data.facebook_url ?? ""),
        githubUrl: String(data.github_url ?? ""),
        xUrl: String(data.x_url ?? ""),
        heroEyebrow: String(
          data.hero_eyebrow || DEFAULT_SITE_SETTINGS.heroEyebrow
        ),
        heroDescription: String(
          data.hero_description || DEFAULT_SITE_SETTINGS.heroDescription
        ),
        ctaHeadline: String(
          data.cta_headline || DEFAULT_SITE_SETTINGS.ctaHeadline
        ),
        ctaDescription: String(
          data.cta_description || DEFAULT_SITE_SETTINGS.ctaDescription
        ),
        updatedAt: String(data.updated_at ?? new Date().toISOString()),
      };
    }
  }
  const db = await readLocalDb();
  return db.settings;
}

export async function updateSiteSettings(
  updates: Omit<SiteSettings, "updatedAt">
): Promise<SiteSettings> {
  const next: SiteSettings = {
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { error } = await supabase.from("site_settings").upsert({
      id: "default",
      business_email: next.businessEmail,
      business_phone: next.businessPhone,
      business_location: next.businessLocation,
      instagram_url: next.instagramUrl,
      linkedin_url: next.linkedinUrl,
      facebook_url: next.facebookUrl,
      github_url: next.githubUrl,
      x_url: next.xUrl,
      hero_eyebrow: next.heroEyebrow,
      hero_description: next.heroDescription,
      cta_headline: next.ctaHeadline,
      cta_description: next.ctaDescription,
      updated_at: next.updatedAt,
    });
    if (error) throw new Error(error.message);
    return next;
  }

  const db = await readLocalDb();
  db.settings = next;
  await writeLocalDb(db);
  return next;
}

// ============================================================================
// CONTACT INQUIRIES
// ============================================================================

export async function createInquiry(
  input: Omit<ContactInquiry, "id" | "status" | "createdAt">
): Promise<ContactInquiry> {
  const inquiry: ContactInquiry = {
    ...input,
    id: `inq-${crypto.randomUUID().slice(0, 8)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { error } = await supabase.from("inquiries").insert({
      id: inquiry.id,
      full_name: inquiry.fullName,
      email: inquiry.email,
      phone: inquiry.phone,
      service: inquiry.service,
      budget: inquiry.budget,
      description: inquiry.description,
      status: inquiry.status,
      email_delivered: inquiry.emailDelivered,
      created_at: inquiry.createdAt,
    });
    if (error) throw new Error(error.message);
    return inquiry;
  }

  const db = await readLocalDb();
  db.inquiries.unshift(inquiry);
  await writeLocalDb(db);
  return inquiry;
}

export async function getInquiries(): Promise<ContactInquiry[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: String(row.id),
      fullName: String(row.full_name),
      email: String(row.email),
      phone: String(row.phone),
      service: String(row.service),
      budget: String(row.budget ?? ""),
      description: String(row.description),
      status: (row.status as InquiryStatus) || "new",
      emailDelivered: Boolean(row.email_delivered),
      createdAt: String(row.created_at),
    }));
  }

  const db = await readLocalDb();
  return [...db.inquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus
): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { error } = await supabase
      .from("inquiries")
      .update({ status })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const db = await readLocalDb();
  const target = db.inquiries.find((i) => i.id === id);
  if (!target) throw new Error("Inquiry not found.");
  target.status = status;
  await writeLocalDb(db);
}

export async function deleteInquiry(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin()!;
    const { error } = await supabase.from("inquiries").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const db = await readLocalDb();
  db.inquiries = db.inquiries.filter((i) => i.id !== id);
  await writeLocalDb(db);
}

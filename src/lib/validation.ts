import { z } from "zod";

export function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function isSafeUrlOrPath(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/")) {
    return !value.startsWith("//");
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const contactInquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer.")
    .transform(sanitizeText),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long.")
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number is too long.")
    .regex(
      /^[+\d\s().-]+$/,
      "Phone number can only include digits, spaces, +, -, and parentheses."
    )
    .transform(sanitizeText),
  company: z
    .string()
    .trim()
    .max(140, "Company name must be 140 characters or fewer.")
    .optional()
    .default("")
    .transform((v) => sanitizeText(v || "")),
  service: z
    .string()
    .trim()
    .min(2, "Please select a service.")
    .max(120)
    .transform(sanitizeText),
  budget: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("")
    .transform((v) => sanitizeText(v || "")),
  timeline: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("")
    .transform((v) => sanitizeText(v || "")),
  description: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters describing your project.")
    .max(3000, "Project description must be 3000 characters or fewer.")
    .transform(sanitizeText),
  // Honeypot anti-spam field — must remain empty
  website: z.string().optional().default(""),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid administrator email."),
  password: z.string().min(1, "Password is required.").max(200),
});

export const projectInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Project name must be at least 2 characters.")
    .max(140)
    .transform(sanitizeText),
  slug: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((v) => (v ? slugify(v) : "")),
  categorySlug: z
    .string()
    .trim()
    .min(2, "Please select a category.")
    .max(80)
    .transform(slugify),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters.")
    .max(400)
    .transform(sanitizeText),
  overview: z
    .string()
    .trim()
    .max(3000)
    .optional()
    .default("")
    .transform((v) => sanitizeText(v || "")),
  clientOrType: z
    .string()
    .trim()
    .max(140)
    .optional()
    .default("Client Project")
    .transform((v) => sanitizeText(v || "Client Project")),
  objectives: z
    .array(z.string().trim().min(1).max(300).transform(sanitizeText))
    .max(12)
    .optional()
    .default([]),
  challenges: z
    .array(z.string().trim().min(1).max(300).transform(sanitizeText))
    .max(12)
    .optional()
    .default([]),
  solution: z
    .string()
    .trim()
    .max(3000)
    .optional()
    .default("")
    .transform((v) => sanitizeText(v || "")),
  technologies: z
    .array(z.string().trim().min(1).max(60).transform(sanitizeText))
    .max(20)
    .optional()
    .default([]),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Project cover image is required.")
    .max(500)
    .refine(isSafeUrlOrPath, "Image URL must be an https/http URL or local path."),
  screenshots: z
    .array(
      z
        .string()
        .trim()
        .max(500)
        .refine(isSafeUrlOrPath, "Screenshot URL must be valid.")
    )
    .max(10)
    .optional()
    .default([]),
  liveUrl: z
    .string()
    .trim()
    .max(500)
    .optional()
    .default("")
    .refine(isSafeUrlOrPath, "Live project URL must start with https:// or http://."),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  isDemo: z.boolean().optional().default(false),
  sortOrder: z.number().int().min(0).max(9999).optional().default(50),
});

export const categoryInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name must be at least 2 characters.")
    .max(80)
    .transform(sanitizeText),
  description: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .transform((v) => sanitizeText(v || "")),
});

export const siteSettingsSchema = z.object({
  businessEmail: z
    .string()
    .trim()
    .email("Business email must be a valid email address.")
    .max(180),
  businessPhone: z.string().trim().min(2).max(80).transform(sanitizeText),
  businessLocation: z.string().trim().min(2).max(160).transform(sanitizeText),
  instagramUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine(isSafeUrlOrPath, "Instagram URL must be valid."),
  linkedinUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine(isSafeUrlOrPath, "LinkedIn URL must be valid."),
  facebookUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine(isSafeUrlOrPath, "Facebook URL must be valid."),
  githubUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine(isSafeUrlOrPath, "GitHub URL must be valid."),
  xUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine(isSafeUrlOrPath, "X URL must be valid."),
  heroEyebrow: z.string().trim().min(3).max(120).transform(sanitizeText),
  heroDescription: z.string().trim().min(10).max(500).transform(sanitizeText),
  ctaHeadline: z.string().trim().min(5).max(160).transform(sanitizeText),
  ctaDescription: z.string().trim().min(10).max(400).transform(sanitizeText),
});

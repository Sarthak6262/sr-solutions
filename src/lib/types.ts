export type ProjectCategorySlug =
  | "websites"
  | "web-applications"
  | "custom-software"
  | "ui-ux-design"
  | "e-commerce"
  | string;

export interface ProjectCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  categorySlug: ProjectCategorySlug;
  categoryName: string;
  shortDescription: string;
  overview: string;
  clientOrType: string;
  objectives: string[];
  challenges: string[];
  solution: string;
  technologies: string[];
  imageUrl: string;
  screenshots: string[];
  liveUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  isDemo: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type InquiryStatus = "new" | "in_review" | "replied" | "archived";

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget: string;
  timeline?: string;
  description: string;
  status: InquiryStatus;
  emailDelivered: boolean;
  createdAt: string;
}

export interface SiteSettings {
  businessEmail: string;
  businessPhone: string;
  businessLocation: string;
  instagramUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  githubUrl: string;
  xUrl: string;
  heroEyebrow: string;
  heroDescription: string;
  ctaHeadline: string;
  ctaDescription: string;
  updatedAt: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  problemSolved: string;
  businessBenefit: string;
  deliverables: string[];
  technologies: string[];
  idealFor: string[];
  iconName:
    | "Globe"
    | "Cpu"
    | "Layers"
    | "AppWindow"
    | "Rocket"
    | "Workflow";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  outputs: string[];
}

export interface DatabaseState {
  categories: ProjectCategory[];
  projects: Project[];
  inquiries: ContactInquiry[];
  settings: SiteSettings;
}

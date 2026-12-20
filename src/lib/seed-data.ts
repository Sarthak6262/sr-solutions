import type { DatabaseState } from "./types";

export const DEFAULT_SITE_SETTINGS: DatabaseState["settings"] = {
  businessEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sarthakwakchaure2058@gmail.com",
  businessPhone:
    process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 9834375622",
  businessLocation:
    process.env.NEXT_PUBLIC_CONTACT_LOCATION || "Configure in Admin Settings",
  instagramUrl: "",
  linkedinUrl: "",
  facebookUrl: "",
  githubUrl: "",
  xUrl: "",
  heroEyebrow: "INNOVATION • TECHNOLOGY • DIGITAL EXCELLENCE",
  heroDescription:
    "From concept to creation and deployment, we build innovative software and digital experiences that help your business grow.",
  ctaHeadline: "HAVE AN IDEA? LET'S MAKE IT REALITY.",
  ctaDescription:
    "Your business deserves a powerful digital presence. Let's work together to build something amazing.",
  updatedAt: "2026-12-04T00:00:00.000Z",
};

export const SEED_DATABASE: DatabaseState = {
  categories: [
    {
      id: "cat-websites",
      slug: "websites",
      name: "Websites",
      description:
        "High-performance corporate, brand, and conversion-focused marketing websites.",
    },
    {
      id: "cat-web-apps",
      slug: "web-applications",
      name: "Web Applications",
      description:
        "Scalable SaaS platforms, client portals, and interactive full-stack web apps.",
    },
    {
      id: "cat-custom-software",
      slug: "custom-software",
      name: "Custom Software",
      description:
        "Bespoke internal platforms, operational dashboards, and workflow automation software.",
    },
    {
      id: "cat-ui-ux",
      slug: "ui-ux-design",
      name: "UI/UX Design",
      description:
        "Modern visual identities, interface architecture, and user-centered design systems.",
    },
    {
      id: "cat-ecommerce",
      slug: "e-commerce",
      name: "E-Commerce",
      description:
        "Fast, secure digital storefronts engineered for product discovery and checkout flow.",
    },
  ],
  projects: [
    {
      id: "proj-corporate-website",
      slug: "corporate-business-website",
      name: "Corporate Business Website",
      categorySlug: "websites",
      categoryName: "Websites",
      shortDescription:
        "A high-contrast, conversion-focused enterprise corporate website concept engineered for fast loading, technical SEO, and clear service discovery.",
      overview:
        "Demonstration showcase illustrating how SR SOLUTIONS designs and engineers flagship corporate websites. Built around bold typographic hierarchy, structured capability matrices, and streamlined lead capture.",
      clientOrType: "Demonstration Showcase (Editable Sample)",
      objectives: [
        "Present complex enterprise capabilities with immediate visual clarity.",
        "Achieve sub-second first contentful paint and strong Core Web Vitals.",
        "Guide prospective clients seamlessly from service exploration to inquiry.",
      ],
      challenges: [
        "Balancing rich technical detail with an uncluttered, scannable layout.",
        "Ensuring crisp dark-mode contrast and responsive behavior across all viewports.",
      ],
      solution:
        "Structured modular Next.js App Router pages powered by semantic HTML, responsive CSS grid layouts, server-validated inquiry handling, and clean geometric visual storytelling.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Schema"],
      imageUrl: "/images/projects/corporate-business-website.svg",
      screenshots: ["/images/projects/corporate-business-website.svg"],
      liveUrl: "",
      isFeatured: true,
      isPublished: true,
      isDemo: true,
      sortOrder: 1,
      createdAt: "2026-12-04T00:00:00.000Z",
      updatedAt: "2026-12-04T00:00:00.000Z",
    },
    {
      id: "proj-ecommerce-website",
      slug: "ecommerce-website",
      name: "E-Commerce Website",
      categorySlug: "e-commerce",
      categoryName: "E-Commerce",
      shortDescription:
        "A sleek dark-mode digital storefront concept featuring dynamic catalog filtering, slide-over cart drawer architecture, and frictionless checkout UX.",
      overview:
        "Demonstration showcase highlighting a modern e-commerce architecture built for speed, product clarity, and mobile conversion.",
      clientOrType: "Demonstration Showcase (Editable Sample)",
      objectives: [
        "Minimize friction between product discovery, variant selection, and cart review.",
        "Deliver responsive product grids that adapt effortlessly from desktop to mobile.",
        "Maintain strong visual hierarchy for pricing, promotions, and primary CTAs.",
      ],
      challenges: [
        "Keeping multi-filter catalog browsing instant without layout shift.",
        "Designing an intuitive persistent cart drawer that works smoothly on small screens.",
      ],
      solution:
        "Engineered a clean client-hydrated catalog state backed by structured product schemas, accessible drawer controls, and optimized asset delivery.",
      technologies: ["React", "Next.js", "TypeScript", "Stripe-Ready API"],
      imageUrl: "/images/projects/ecommerce-website.svg",
      screenshots: ["/images/projects/ecommerce-website.svg"],
      liveUrl: "",
      isFeatured: true,
      isPublished: true,
      isDemo: true,
      sortOrder: 2,
      createdAt: "2026-12-04T00:00:00.000Z",
      updatedAt: "2026-12-04T00:00:00.000Z",
    },
    {
      id: "proj-business-dashboard",
      slug: "business-management-dashboard",
      name: "Business Management Dashboard",
      categorySlug: "custom-software",
      categoryName: "Custom Software",
      shortDescription:
        "An integrated operations and analytics command center concept unifying team KPIs, client records, and approval workflows in one secure interface.",
      overview:
        "Demonstration showcase of custom internal software tailored for growing operations teams who need unified visibility without switching across fragmented tools.",
      clientOrType: "Demonstration Showcase (Editable Sample)",
      objectives: [
        "Consolidate operational metrics, activity feeds, and searchable tables in one workspace.",
        "Enforce strict role-based access control and server-side validation.",
        "Provide instant filtering and status updates with optimistic UI feedback.",
      ],
      challenges: [
        "Presenting dense operational tables and trend charts cleanly on both laptops and tablets.",
        "Protecting sensitive business records behind verified server-side authorization.",
      ],
      solution:
        "Designed a modular dashboard shell with collapsible navigation, crisp data visualization cards, PostgreSQL-ready API endpoints, and strict input sanitization.",
      technologies: ["Next.js", "PostgreSQL", "Supabase", "Role-Based Auth"],
      imageUrl: "/images/projects/business-management-dashboard.svg",
      screenshots: ["/images/projects/business-management-dashboard.svg"],
      liveUrl: "",
      isFeatured: true,
      isPublished: true,
      isDemo: true,
      sortOrder: 3,
      createdAt: "2026-12-04T00:00:00.000Z",
      updatedAt: "2026-12-04T00:00:00.000Z",
    },
    {
      id: "proj-modern-web-app",
      slug: "modern-web-application",
      name: "Modern Web Application",
      categorySlug: "web-applications",
      categoryName: "Web Applications",
      shortDescription:
        "A collaborative SaaS web application concept built with multi-stage project boards, structured team workflows, and responsive cloud sync.",
      overview:
        "Demonstration showcase illustrating SR SOLUTIONS' full-stack web application engineering for interactive SaaS workspaces and client portals.",
      clientOrType: "Demonstration Showcase (Editable Sample)",
      objectives: [
        "Support multi-stage collaborative workflows with clear visual state indicators.",
        "Provide fast, keyboard-friendly navigation and predictable loading states.",
        "Architect clean API boundaries ready for multi-tenant database scaling.",
      ],
      challenges: [
        "Keeping interactive board and workspace views fluid across desktop and touch devices.",
        "Preventing stale UI states during concurrent record updates.",
      ],
      solution:
        "Built a TypeScript-first React workspace backed by validated REST endpoints, deterministic state transitions, and clean component boundaries.",
      technologies: ["React 19", "Next.js", "TypeScript", "REST APIs"],
      imageUrl: "/images/projects/modern-web-application.svg",
      screenshots: ["/images/projects/modern-web-application.svg"],
      liveUrl: "",
      isFeatured: true,
      isPublished: true,
      isDemo: true,
      sortOrder: 4,
      createdAt: "2026-12-04T00:00:00.000Z",
      updatedAt: "2026-12-04T00:00:00.000Z",
    },
    {
      id: "proj-portfolio-website",
      slug: "portfolio-website",
      name: "Portfolio Website",
      categorySlug: "ui-ux-design",
      categoryName: "UI/UX Design",
      shortDescription:
        "An editorial dark-theme creative showcase and UI/UX design system built with bold uppercase typography, grid discipline, and fluid transitions.",
      overview:
        "Demonstration showcase highlighting UI/UX direction and brand-focused digital storytelling for agencies, studios, and modern technology brands.",
      clientOrType: "Demonstration Showcase (Editable Sample)",
      objectives: [
        "Create unmistakable visual hierarchy using Space Grotesk display typography.",
        "Showcase visual case studies without heavy JavaScript bloat.",
        "Ensure full accessibility compliance including reduced-motion support.",
      ],
      challenges: [
        "Achieving an expressive editorial aesthetic while keeping mobile layouts clean and fast.",
        "Maintaining high contrast across dark surfaces and subtle grid overlays.",
      ],
      solution:
        "Crafted a bespoke token-driven design system with CSS grid backgrounds, high-contrast electric blue accents, and lightweight IntersectionObserver reveal animations.",
      technologies: ["UI/UX Design", "Design Systems", "Tailwind CSS", "CSS Motion"],
      imageUrl: "/images/projects/portfolio-website.svg",
      screenshots: ["/images/projects/portfolio-website.svg"],
      liveUrl: "",
      isFeatured: false,
      isPublished: true,
      isDemo: true,
      sortOrder: 5,
      createdAt: "2026-12-04T00:00:00.000Z",
      updatedAt: "2026-12-04T00:00:00.000Z",
    },
    {
      id: "proj-automation-system",
      slug: "business-automation-system",
      name: "Business Automation System",
      categorySlug: "custom-software",
      categoryName: "Custom Software",
      shortDescription:
        "An event-driven workflow automation engine concept connecting web inquiries, webhook triggers, email notifications, and operational reporting.",
      overview:
        "Demonstration showcase illustrating how SR SOLUTIONS eliminates repetitive manual coordination by connecting forms, APIs, and internal tools.",
      clientOrType: "Demonstration Showcase (Editable Sample)",
      objectives: [
        "Automate incoming inquiry triage, validation, and notification routing.",
        "Eliminate manual copy-pasting across email, spreadsheets, and tracking tools.",
        "Provide transparent audit trails and failure handling for every automated step.",
      ],
      challenges: [
        "Handling third-party API latency and transient errors gracefully without dropping events.",
        "Securing webhook and submission endpoints against spam and abuse.",
      ],
      solution:
        "Architected a schema-validated Node.js pipeline with rate limiting, honeypot spam checks, structured database logging, and Resend transactional alerts.",
      technologies: ["Node.js", "Webhooks", "Zod Validation", "Resend API"],
      imageUrl: "/images/projects/business-automation-system.svg",
      screenshots: ["/images/projects/business-automation-system.svg"],
      liveUrl: "",
      isFeatured: false,
      isPublished: true,
      isDemo: true,
      sortOrder: 6,
      createdAt: "2026-12-04T00:00:00.000Z",
      updatedAt: "2026-12-04T00:00:00.000Z",
    },
  ],
  inquiries: [],
  settings: DEFAULT_SITE_SETTINGS,
};

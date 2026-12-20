import type { FaqItem, ProcessStep, ServiceItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "website-development",
    title: "WEBSITE DESIGN & DEVELOPMENT",
    shortTitle: "Website Development",
    description:
      "Fast, mobile-responsive, search-optimized business websites built to convert visitors into qualified enquiries.",
    longDescription:
      "We engineer high-converting, search-optimized business websites built on modern React and Next.js foundations. Every site is crafted for speed, mobile responsiveness, accessibility, and lasting brand authority.",
    problemSolved:
      "Replaces slow, outdated, or template-bound sites that fail to earn visitor trust or generate leads.",
    businessBenefit:
      "Higher enquiry conversion, stronger search visibility, and effortless mobile usability.",
    deliverables: [
      "Custom responsive UI tailored to your brand identity",
      "Technical SEO, Open Graph, schema markup, and XML sitemap",
      "Core Web Vitals and performance optimization",
      "Admin-managed portfolio and content updates",
      "HTTPS security hardening and production launch",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    idealFor: [
      "Growing companies establishing digital authority",
      "B2B firms seeking higher lead conversion",
      "Brands upgrading legacy websites to modern stacks",
    ],
    iconName: "Globe",
  },
  {
    slug: "custom-software-development",
    title: "CUSTOM SOFTWARE DEVELOPMENT",
    shortTitle: "Custom Software",
    description:
      "Tailored internal software, client portals, and APIs built around your exact operational rules.",
    longDescription:
      "Off-the-shelf tools rarely fit unique operational workflows. We architect and build tailored software systems, internal operations portals, APIs, and data platforms aligned precisely to how your business works.",
    problemSolved:
      "Eliminates error-prone manual spreadsheets and disconnected software tools.",
    businessBenefit:
      "Streamlined operations, accurate centralized records, and role-based data security.",
    deliverables: [
      "Requirements discovery and technical system architecture",
      "Modular, maintainable backend services and REST/GraphQL APIs",
      "PostgreSQL database modeling and role-based access control",
      "Comprehensive automated validation and security hardening",
      "Documentation, handover, and iterative scaling support",
    ],
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Supabase", "REST APIs"],
    idealFor: [
      "Teams replacing fragmented spreadsheets",
      "Organizations requiring specialized business rules",
      "Companies needing secure multi-role portals",
    ],
    iconName: "Cpu",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX DESIGN",
    shortTitle: "UI/UX Design",
    description:
      "Clear, intuitive interfaces and cohesive design systems that reduce user friction and build instant trust.",
    longDescription:
      "Great software feels effortless. We design structured information architectures, design systems, interactive prototypes, and high-contrast modern interfaces that reduce friction and elevate user trust.",
    problemSolved:
      "Fixes confusing navigation, cluttered screens, and high visitor drop-off.",
    businessBenefit:
      "Faster user onboarding, clearer product value, and consistent brand polish across devices.",
    deliverables: [
      "User journey mapping and information architecture",
      "Interactive wireframes and high-fidelity UI mockups",
      "Reusable component libraries and typography systems",
      "Responsive desktop, tablet, and mobile layouts",
      "Accessibility-conscious contrast and keyboard flows",
    ],
    technologies: ["Design Systems", "Figma Workflows", "Tailwind Tokens", "WCAG"],
    idealFor: [
      "Startups preparing product launches",
      "SaaS platforms modernizing complex dashboards",
      "Brands seeking a clear, cohesive visual identity",
    ],
    iconName: "Layers",
  },
  {
    slug: "web-application-development",
    title: "WEB & E-COMMERCE APPLICATIONS",
    shortTitle: "Web Applications",
    description:
      "Scalable full-stack web applications, SaaS dashboards, and conversion-focused e-commerce platforms.",
    longDescription:
      "From SaaS platforms and e-commerce storefronts to real-time analytics dashboards, we build full-stack web applications engineered for reliability, responsive interaction, and long-term maintainability.",
    problemSolved:
      "Bridges the gap between static brochure websites and complex, data-driven customer tools.",
    businessBenefit:
      "Scalable product architecture ready for customer accounts, payments, and growing traffic.",
    deliverables: [
      "Full-stack Next.js App Router & API architecture",
      "Secure authentication, sessions, and authorization",
      "Interactive dashboards, filtering, and e-commerce flows",
      "Cloud file storage and transactional email pipelines",
      "End-to-end error handling and monitoring readiness",
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Resend"],
    idealFor: [
      "SaaS products and digital service platforms",
      "Online retail brands needing fast storefronts",
      "Client and partner collaboration portals",
    ],
    iconName: "AppWindow",
  },
  {
    slug: "deployment-and-maintenance",
    title: "DEPLOYMENT, SEO & MAINTENANCE",
    shortTitle: "Deployment & Support",
    description:
      "Reliable production launches, technical SEO, security updates, and ongoing website care.",
    longDescription:
      "Launching is just day one. We configure production hosting, custom domains, SSL/HTTPS, technical SEO, security updates, and ongoing performance monitoring so your digital systems stay fast and dependable.",
    problemSolved:
      "Prevents brittle deployments, broken updates, security drift, and poor search indexing.",
    businessBenefit:
      "Consistent uptime, clean Core Web Vitals, and peace of mind after launch.",
    deliverables: [
      "Vercel / cloud production deployment and DNS setup",
      "Technical SEO (sitemaps, metadata, structured data)",
      "Environment variable, secret, and database policy auditing",
      "Dependency updates, bug fixes, and regression verification",
      "Iterative feature enhancements as your business grows",
    ],
    technologies: ["Vercel", "GitHub CI/CD", "Supabase", "DNS / SSL", "SEO"],
    idealFor: [
      "Businesses needing a reliable long-term tech partner",
      "Teams migrating applications to modern cloud infrastructure",
      "Production apps requiring ongoing security hygiene",
    ],
    iconName: "Rocket",
  },
  {
    slug: "business-automation",
    title: "BUSINESS AUTOMATION",
    shortTitle: "Business Automation",
    description:
      "Smart integrations connecting forms, emails, WhatsApp, and databases to save hours of manual work.",
    longDescription:
      "Eliminate repetitive manual tasks and disconnected systems. We connect your forms, CRMs, notifications, reporting pipelines, and internal approvals into streamlined automated workflows.",
    problemSolved:
      "Stops leads from falling through cracks and removes repetitive manual data entry.",
    businessBenefit:
      "Faster lead response times, fewer human errors, and clear visibility over every enquiry.",
    deliverables: [
      "Workflow bottleneck analysis and automation blueprint",
      "API integrations and webhook-driven event pipelines",
      "Automated lead routing, notifications, and status tracking",
      "Scheduled data synchronization and structured reporting",
      "Resilient error retries and audit logging",
    ],
    technologies: ["Node.js", "Webhooks", "APIs", "SMTP / Resend", "Cloud DB"],
    idealFor: [
      "Operations teams handling high manual data entry",
      "Service businesses automating lead-to-onboarding flows",
      "Managers seeking real-time operational visibility",
    ],
    iconName: "Workflow",
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Your Ideas, Our Creativity.",
    description:
      "We listen deeply to your vision and elevate it with thoughtful design, clear UX, and original technical thinking.",
  },
  {
    number: "02",
    title: "Solutions Designed Around Your Business.",
    description:
      "No cookie-cutter templates. Every architecture, interface, and workflow is tailored to your goals and audience.",
  },
  {
    number: "03",
    title: "Modern Technologies.",
    description:
      "We build with proven, modern frameworks like Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL for lasting speed.",
  },
  {
    number: "04",
    title: "Responsive and Scalable Development.",
    description:
      "Seamless experiences across desktop, tablet, and mobile paired with clean codebases built to scale effortlessly.",
  },
  {
    number: "05",
    title: "Professional Communication.",
    description:
      "Transparent milestones, honest technical guidance, and clear updates from discovery through post-launch support.",
  },
  {
    number: "06",
    title: "Quality-Focused Delivery.",
    description:
      "Rigorous type checking, validation, security hardening, and browser verification before anything ships to production.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Requirement Analysis",
    description:
      "Understand your business objectives, target audience, functional requirements, and project expectations.",
    outputs: ["Discovery Brief", "Scope Definition", "Success Criteria"],
  },
  {
    number: "02",
    title: "Planning & UI/UX Design",
    description:
      "Prepare the information architecture, layout wireframes, visual design system, and technical roadmap.",
    outputs: ["Site Structure", "UI/UX Design", "Architecture Plan"],
  },
  {
    number: "03",
    title: "Development & Implementation",
    description:
      "Build the frontend, backend APIs, database integrations, and responsive layouts cleanly in TypeScript.",
    outputs: ["Full-Stack Code", "API & DB Integration", "Responsive UI"],
  },
  {
    number: "04",
    title: "Testing & Quality Assurance",
    description:
      "Verify form validation, navigation, mobile responsiveness, performance, security, and browser compatibility.",
    outputs: ["Type & Lint Checks", "Cross-Device QA", "Security Audit"],
  },
  {
    number: "05",
    title: "Deployment & Delivery",
    description:
      "Configure production hosting, custom domain DNS, SSL/HTTPS, and launch the verified application.",
    outputs: ["Production Launch", "Domain & SSL", "SEO Indexing"],
  },
  {
    number: "06",
    title: "Maintenance & Support",
    description:
      "Provide ongoing technical support, dependency updates, content guidance, and iterative enhancements.",
    outputs: ["Security Updates", "Uptime Care", "Ongoing Support"],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What types of websites and software do you develop?",
    answer:
      "We build corporate business websites, e-commerce storefronts, custom full-stack web applications, internal management dashboards, UI/UX design systems, and business workflow automations tailored to your requirements.",
  },
  {
    question: "How does your development process work?",
    answer:
      "We follow six clear stages: Discovery & Requirement Analysis, Planning & UI/UX Design, Development & Implementation, Testing & Quality Assurance, Deployment & Delivery, and optional Maintenance & Support.",
  },
  {
    question: "How much does a website or custom software project cost?",
    answer:
      "Pricing depends on scope, number of pages or screens, custom integrations, and backend complexity. Share your requirements through our quote form and we will provide a transparent, itemized proposal—never hidden fees.",
  },
  {
    question: "How long does development typically take?",
    answer:
      "A focused business website typically takes 2 to 4 weeks depending on content readiness and feedback cycles, while custom web applications or dashboards take 4 to 10+ weeks. We establish realistic milestones during planning.",
  },
  {
    question: "Will my website work properly on mobile devices?",
    answer:
      "Yes. Every interface we deliver is engineered mobile-first and verified across desktop, laptop, tablet, and smartphone viewports with readable typography, accessible navigation, and zero horizontal overflow.",
  },
  {
    question: "Can I update portfolio items or site content after launch?",
    answer:
      "Yes. Your website includes a protected Admin Portal (/admin) where you can add, edit, publish, or unpublish portfolio projects, manage categories, review enquiries, and update business contact details without editing code.",
  },
  {
    question: "Do you provide post-launch maintenance and third-party integrations?",
    answer:
      "Yes. We provide agreed post-launch maintenance, security updates, and technical support, and can integrate email providers (Gmail SMTP / Resend), databases (Supabase / PostgreSQL), WhatsApp links, payment gateways, and REST APIs.",
  },
  {
    question: "How can I request a project quotation?",
    answer:
      "Fill out our project enquiry form on the Home or Contact page with your service, timeline, and brief description, or reach out directly via email or WhatsApp (+91 9834375622). Every enquiry is reviewed promptly.",
  },
];

export const CAPABILITIES_INDEX = [
  "Next.js Architecture",
  "React Interfaces",
  "TypeScript Systems",
  "Tailwind Design",
  "Custom APIs",
  "PostgreSQL Databases",
  "Supabase Integration",
  "Admin Dashboards",
  "E-Commerce Storefronts",
  "SaaS Applications",
  "UI/UX Prototyping",
  "Responsive Web Design",
  "Technical SEO",
  "Core Web Vitals",
  "Workflow Automation",
  "Webhook Pipelines",
  "Email Integrations",
  "Role-Based Auth",
  "Cloud File Storage",
  "Vercel Deployment",
  "Performance Audits",
  "Legacy Modernization",
  "Design Systems",
  "Ongoing Maintenance",
];

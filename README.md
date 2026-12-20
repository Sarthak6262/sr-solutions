# SR SOLUTIONS

<p align="center">
  <img src="public/brand/sr-logo-crest.png" alt="SR SOLUTIONS Logo" width="420" />
</p>

> **Digital Engineering, Custom Web Applications, UI/UX Design & Business Growth Solutions.**

**SR Solutions** is a modern full-stack software agency web platform built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. It combines a high-conversion public agency website, interactive portfolio showcase, lead-capture & multi-channel notification pipeline, and a protected Administrator Dashboard with optional Supabase PostgreSQL/Storage or zero-config persistent local JSON storage.

---

### Project Links & Resources

- **SR Solutions GitHub Repository:** [https://github.com/sarthak6262/sr-solutions](https://github.com/sarthak6262/sr-solutions)
- **Embarko Project Link:** [https://sr-solutions.embarko.app](https://sr-solutions.embarko.app)

---

## 1. Project Overview

SR SOLUTIONS empowers startups, small businesses, and enterprises to launch fast, trustworthy digital products. This repository powers the complete production web presence for SR Solutions:

- Public corporate website presenting core service lines, engineering workflow, and technical expertise.
- Filterable digital project showcase and structured case-study pages.
- End-to-end project enquiry system with spam protection, server validation, and automated notifications.
- Role-protected Admin Portal (`/admin`) for reviewing customer enquiries, publishing projects, uploading media, and editing live business settings.

---

## 2. Main Objectives

1. **Clear Business Value & Conversion**: Communicate software engineering services clearly with clear calls-to-action ("Get a Free Quote", "View Our Work", quick WhatsApp/email/phone contact).
2. **Authentic Portfolio Presentation**: Organize showcase projects by category with dedicated case-study routes (`/projects/[slug]`).
3. **Streamlined Lead Generation**: Capture structured project inquiries (`name`, `email`, `phone`, `service`, `budget`, `message`) with rate limiting and validation.
4. **Zero-Friction Content Management**: Enable non-code updates to portfolio items, project images, inquiry statuses, and contact metadata through `/admin`.
5. **Dual-Mode Persistence**: Run out-of-the-box with zero external setup via local/volume-backed JSON (`DATA_DIR`), or scale seamlessly to Supabase PostgreSQL + Object Storage.

---

## 3. Key Features

- **Multi-Page Marketing & Agency Experience**:
  - Home (`/`), About (`/about`), Services overview & detail pages (`/services`, `/services/[slug]`), Filterable Portfolio & Case Studies (`/projects`, `/projects/[slug]`), Delivery Process (`/process`), Contact (`/contact`), Privacy Policy (`/privacy-policy`), Terms (`/terms`), plus custom 404, loading, and error boundaries.
- **Protected Admin Portal (`/admin`)**:
  - HTTP-only `HS256` JWT session authentication via Next.js 16 [`src/proxy.ts`](src/proxy.ts) + server-side `requireAdmin()` guards.
  - Rate-limited `/admin/login` with constant-time `crypto.timingSafeEqual` and optional `scrypt` password hashing.
  - Real-time inquiry inbox (`/admin/inquiries`) supporting workflow status tracking (`new`, `in_review`, `replied`, `archived`).
  - Portfolio CRUD, category management, drag/file image uploads (`PNG`, `JPEG`, `WEBP`, `SVG` verified by magic bytes), and dynamic site settings editor.
- **Enquiry Backend & Notifications (`/api/contact`)**:
  - Client + server **Zod v4** schema validation, string sanitization, honeypot field trap, and sliding-window IP rate limiting.
  - Supports Gmail/SMTP (`nodemailer`), Resend API (`resend`), and optional SMS/WhatsApp server notifications.
- **SEO & Responsive Brand Identity**:
  - Crisp official crescent **SR SOLUTIONS** logo lockups (`horizontal`, `compact`) engineered for visibility across light mode, dark containers, dark browser extensions, and mobile screens.
  - Dynamic `sitemap.xml`, `robots.txt`, and dynamic Open Graph image generation (`src/app/opengraph-image.tsx`).

---

## 4. Technology Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5` |
| **Styling & UI** | Tailwind CSS `v4` (`@tailwindcss/turbopack`), Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), `lucide-react` |
| **Validation & Auth** | `zod` `v4`, `jose` (`HS256` JWT), Node.js `crypto` (`scryptSync`, `timingSafeEqual`) |
| **Database & Storage** | `@supabase/supabase-js` (PostgreSQL + RLS + Object Storage) with automatic `DATA_DIR` / JSON fallback |
| **Email & Messaging** | `nodemailer` (SMTP / Gmail) & `resend` (API delivery) |
| **Deployment** | Embarko (`https://sr-solutions.embarko.app`) / Vercel-compatible Node.js server |

---

## 5. System Architecture

```text
+-------------------------------------------------------------------+
|                        Next.js 16 Frontend                        |
|  App Router Pages (/ , /services, /projects, /process, /contact)  |
|  Protected Admin UI (/admin, /admin/inquiries, /admin/login)      |
+---------------------------------+---------------------------------+
                                  |
                         src/proxy.ts (JWT Guard)
                                  |
+---------------------------------v---------------------------------+
|                      Next.js Route Handlers                       |
|  /api/contact  |  /api/projects  |  /api/auth/*  |  /api/admin/*  |
+------------------+-----------------------------+------------------+
                   |                             |
        +----------v----------+       +----------v----------+
        |  Notifications      |       |  src/lib/store.ts   |
        |  Nodemailer / SMTP  |       |  Unified Persistence|
        |  Resend API         |       +----------+----------+
        +---------------------+                  |
                                    +------------+------------+
                                    |                         |
                           +--------v--------+      +---------v---------+
                           | Supabase DB     |      | Local / DATA_DIR  |
                           | & Storage Bucket|      | JSON & Uploads    |
                           +-----------------+      +-------------------+
```

---

## 6. Project Folder Structure

```text
├── public/
│   ├── brand/                       # Official SR SOLUTIONS logo & mark assets
│   └── images/
│       ├── hero-showcase.jpg        # Homepage hero visual artwork
│       └── projects/                # Portfolio category showcase graphics
├── supabase/
│   └── schema.sql                   # PostgreSQL schema, RLS policies & storage setup
├── src/
│   ├── proxy.ts                     # Route & API middleware protection for /admin/*
│   ├── app/
│   │   ├── page.tsx                 # Homepage
│   │   ├── layout.tsx               # Root layout, fonts & SEO metadata
│   │   ├── globals.css              # Tailwind v4 design tokens & animations
│   │   ├── about/page.tsx           # Company overview & brand showcase
│   │   ├── services/                # Services catalog & /services/[slug] pages
│   │   ├── projects/                # Portfolio grid & /projects/[slug] case studies
│   │   ├── process/page.tsx         # 5-step software delivery workflow
│   │   ├── contact/page.tsx         # Contact details & inquiry page
│   │   ├── admin/                   # Admin dashboard, /admin/inquiries, /admin/login
│   │   ├── api/                     # REST route handlers (public, auth, admin)
│   │   ├── icon.png                 # Official favicon
│   │   ├── opengraph-image.tsx      # Dynamic Open Graph preview image
│   │   ├── robots.ts                # Robots metadata route
│   │   └── sitemap.ts               # Dynamic XML sitemap route
│   ├── components/
│   │   ├── admin/                   # AdminDashboardClient
│   │   ├── brand/SrLogo.tsx         # Responsive SR SOLUTIONS logo component
│   │   ├── layout/                  # SiteHeader, SiteFooter, FloatingWhatsApp
│   │   ├── sections/                # HeroSection, PortfolioShowcase, ContactForm, FAQ, CTA
│   │   └── ui/Reveal.tsx            # Scroll animation helper
│   └── lib/
│       ├── admin-guard.ts           # Server session verification helper
│       ├── auth.ts                  # JWT signing & scrypt/timing-safe credential check
│       ├── email.ts                 # SMTP (Nodemailer) & Resend delivery
│       ├── rate-limit.ts            # Sliding-window IP rate limiter
│       ├── seed-data.ts             # Initial demo categories, showcases & defaults
│       ├── services-data.ts         # Services, deliverables & FAQ content
│       ├── store.ts                 # Unified Supabase / DATA_DIR persistence layer
│       ├── supabase.ts              # Server-side Supabase client helper
│       ├── types.ts                 # Shared TypeScript interfaces
│       └── validation.ts            # Zod validation & input sanitization
├── .env.example                     # Safe environment variable template
├── .gitignore                       # Git exclusions (.env*, data/, node_modules/, .next/)
├── next.config.ts                   # Next.js & security headers configuration
├── package.json                     # Dependencies & npm scripts
└── tsconfig.json                    # TypeScript configuration
```

---

## 7. Installation Instructions

### Prerequisites

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/sarthak6262/sr-solutions.git
cd sr-solutions

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env.local
```

---

## 8. Environment Configuration

Copy [`.env.example`](.env.example) to `.env.local` and configure values locally. Never commit `.env.local` or secrets to Git.

| Variable | Requirement | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Required | Canonical base URL for metadata, Open Graph, `sitemap.xml`, and `robots.txt` |
| `ADMIN_EMAIL` | Required for Admin | Administrator login email for `/admin/login` |
| `ADMIN_PASSWORD_HASH` | Recommended (Prod) | `salt:scryptHex` password hash generated via Node `crypto` |
| `ADMIN_PASSWORD` | Fallback (Dev) | Fallback plaintext password checked only when `ADMIN_PASSWORD_HASH` is unset |
| `ADMIN_SESSION_SECRET` | Required | 32+ character random secret used to sign `HS256` session cookies |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional (Email) | SMTP / Gmail App Password configuration for enquiry notifications |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | Optional (Email) | Resend API alternative for transactional email notifications |
| `CONTACT_NOTIFICATION_EMAIL` | Optional (Email) | Destination email address for new project enquiries |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Optional (Prod DB) | Enables PostgreSQL + Supabase Storage persistence |
| `SUPABASE_STORAGE_BUCKET` | Optional | Public Supabase bucket name for uploaded images (`project-images`) |
| `DATA_DIR` | Automatic on Embarko | Persistent directory path for local JSON data fallback |

Generate secure secrets with Node.js:

```bash
# Session secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Scrypt password hash for ADMIN_PASSWORD_HASH
node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');const h=c.scryptSync('YOUR_STRONG_PASSWORD',s,64).toString('hex');console.log(s+':'+h)"
```

---

## 9. Database Configuration

### Option A: Zero-Config Local / Persistent Volume Mode (Default)

When Supabase keys are omitted, `src/lib/store.ts` automatically stores categories, projects, inquiries, and site settings in `$DATA_DIR/sr-solutions-db.json` (or `./data/sr-solutions-db.json` locally) and seeds starter demo showcases on first request.

### Option B: Supabase PostgreSQL + Storage (Recommended at Scale)

1. Create a project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql) to provision `categories`, `projects`, `inquiries`, `site_settings`, Row-Level Security (RLS) rules, and the `project-images` bucket.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (or your hosting environment variables).

---

## 10. Running Instructions

```bash
# Start development server (http://localhost:3000)
npm run dev

# Run TypeScript type checks
npm run typecheck

# Run ESLint
npm run lint

# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 11. API Documentation

### Public & Auth Endpoints

| Method & Endpoint | Access | Description |
| --- | --- | --- |
| `GET /api/projects` | Public | Lists published portfolio projects and categories |
| `POST /api/contact` | Public | Validates, sanitizes, rate-limits, persists, and notifies on new enquiries |
| `POST /api/auth/login` | Public | Verifies admin credentials and sets HTTP-only `sr_admin_session` cookie |
| `POST /api/auth/logout` | Public | Clears the admin session cookie |
| `GET /api/auth/session` | Public | Returns current authenticated admin session status |

### Protected Admin Endpoints (Requires valid `sr_admin_session` cookie)

| Method & Endpoint | Access | Description |
| --- | --- | --- |
| `GET /api/admin/overview` | Admin | Dashboard statistics, unread enquiry counts, and recent leads |
| `GET, POST /api/admin/projects` | Admin | List all projects or create a new project |
| `PATCH, DELETE /api/admin/projects/[id]` | Admin | Update or delete an existing project |
| `GET, POST /api/admin/categories` | Admin | List or create project categories |
| `PATCH, DELETE /api/admin/categories/[id]` | Admin | Rename or delete a project category |
| `GET /api/admin/inquiries` | Admin | Retrieve submitted project enquiries |
| `PATCH, DELETE /api/admin/inquiries/[id]` | Admin | Update enquiry workflow status or delete an entry |
| `GET, PATCH /api/admin/settings` | Admin | Read or update site contact details and configuration |
| `POST /api/admin/upload` | Admin | Upload validated `PNG`, `JPEG`, `WEBP`, or `SVG` images (`<= 5 MB`) |

---

## 12. Visuals & Showcase Preview

- **Official Brand Crest**: [`public/brand/sr-logo-crest.png`](public/brand/sr-logo-crest.png)
- **Hero Visual Showcase**:

<p align="center">
  <img src="public/images/hero-showcase.jpg" alt="SR SOLUTIONS Engineering Showcase" width="720" />
</p>

- **Live Hosted Preview**: Visit [https://sr-solutions.embarko.app](https://sr-solutions.embarko.app) to explore the homepage, service detail pages, filterable portfolio, and enquiry workflow live.

---

## 13. Future Enhancements

- Client portal with project milestone tracking and invoice downloads.
- Automated email template previews and multi-recipient routing rules in `/admin`.
- Interactive pricing estimator & scheduled consultation calendar integration.
- Multi-language / localization support (`next-intl`).

---

## 14. Author Information

- **Author:** Sarthak Wakchaure
- **GitHub:** [https://github.com/sarthak6262](https://github.com/sarthak6262)
- **Project:** SR Solutions ([https://github.com/sarthak6262/sr-solutions](https://github.com/sarthak6262/sr-solutions))

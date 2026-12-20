import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import {
  CAPABILITIES_INDEX,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  WHY_CHOOSE_US,
} from "@/lib/services-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
import {
  getCategories,
  getPublicProjects,
  getSiteSettings,
} from "@/lib/store";

export const dynamic = "force-dynamic";

const CORE_VALUES = [
  {
    name: "Creativity",
    desc: "Original thinking and expressive design tailored to every brand.",
  },
  {
    name: "Innovation",
    desc: "Applying modern architectures and smart automation for competitive edge.",
  },
  {
    name: "Quality",
    desc: "Clean, maintainable code tested for speed, accessibility, and precision.",
  },
  {
    name: "Reliability",
    desc: "Dependable systems engineered for stability and long-term performance.",
  },
  {
    name: "Professionalism",
    desc: "Transparent communication, clear milestones, and accountable delivery.",
  },
  {
    name: "Client Satisfaction",
    desc: "Measuring our success by the tangible growth of the businesses we serve.",
  },
];

export default async function HomePage() {
  const [projects, categories, settings] = await Promise.all([
    getPublicProjects(),
    getCategories(),
    getSiteSettings(),
  ]);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SR SOLUTIONS",
      description:
        "Software development and digital solutions company building custom websites, web applications, custom software, UI/UX design, and business automation.",
      url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      email: settings.businessEmail,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero Section */}
      <HeroSection
        eyebrow={settings.heroEyebrow}
        description={settings.heroDescription}
      />

      {/* 2. Business Introduction & Brand Philosophy */}
      <section className="bg-white border-b border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal direction="left" className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                ABOUT SR SOLUTIONS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                INNOVATION MEETS{" "}
                <span className="text-[#2563EB]">CREATIVITY.</span>
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#667085]">
                At SR SOLUTIONS, we combine technology, creativity, and
                strategic thinking to transform business challenges into powerful
                digital opportunities.
              </p>

              <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 transition-transform duration-300 hover:-translate-y-0.5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#2563EB] mb-1.5">
                  Brand Philosophy
                </p>
                <p className="font-display text-lg sm:text-xl font-bold text-[#101828]">
                  &ldquo;Your Ideas + Our Creativity = Powerful Digital
                  Solutions.&rdquo;
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm font-medium text-[#101828]">
                {[
                  "Client-focused approach",
                  "Creative problem-solving",
                  "Professional development",
                  "Reliable deployment",
                  "Business growth through technology",
                ].map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED] transition-colors"
                >
                  <span>Read more about our story &amp; approach</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* Right: Mission, Vision & Core Values */}
            <Reveal direction="right" delayMs={100} className="lg:col-span-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-6 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#2563EB] shadow-xs border border-[#DBEAFE]">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase text-[#101828]">
                    Our Mission
                  </h3>
                  <p className="text-sm leading-relaxed text-[#667085]">
                    To combine creativity, technology, and innovation to deliver
                    meaningful digital experiences that empower modern
                    businesses.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF]/70 p-6 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#7C3AED] shadow-xs border border-[#EDE9FE]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase text-[#101828]">
                    Our Vision
                  </h3>
                  <p className="text-sm leading-relaxed text-[#667085]">
                    To become a trusted digital technology partner for
                    businesses looking to grow and succeed in the modern digital
                    world.
                  </p>
                </div>
              </div>

              {/* Core Values Matrix */}
              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101828]">
                    Our Core Values
                  </h3>
                  <Shield className="h-4 w-4 text-[#2563EB]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CORE_VALUES.map((val) => (
                    <div
                      key={val.name}
                      className="rounded-xl border border-[#E4E7EC] bg-white p-3.5 shadow-2xs transition-all duration-200 hover:border-[#2563EB]/40"
                    >
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                        {val.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                        {val.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section className="bg-[#F8FAFC] border-b border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  WHAT WE BUILD
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                  SMART SOLUTIONS.{" "}
                  <span className="text-[#2563EB]">POWERFUL RESULTS.</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7C3AED] hover:text-[#2563EB] transition-colors"
              >
                <span>View all service specifications</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 65}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white p-7 shadow-xs transition-all duration-300 hover:border-[#2563EB]/50 hover:shadow-xl hover:shadow-blue-950/5 hover:-translate-y-1.5">
                  {/* Animated top gradient bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white group-hover:scale-105">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#94A3B8] group-hover:text-[#2563EB] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-[#101828] group-hover:text-[#2563EB] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#667085] flex-1">
                    {service.description}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#2563EB]">
                    {service.businessBenefit}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E4E7EC]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] group-hover:text-[#7C3AED] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Multi-column Capabilities Index */}
          <Reveal direction="scale" delayMs={120}>
            <div className="mt-14 rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-10 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#101828]">
                    FULL-SPECTRUM{" "}
                    <span className="text-[#2563EB]">DIGITAL CAPABILITIES</span>
                  </h3>
                  <p className="mt-1.5 text-sm text-[#667085]">
                    Technologies and engineering disciplines we combine to bring
                    your product to life.
                  </p>
                </div>
                <Link
                  href="/services"
                  className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] hover:text-[#2563EB] transition-colors shrink-0"
                >
                  Explore capabilities →
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-3 text-sm text-[#667085]">
                {CAPABILITIES_INDEX.map((item) => (
                  <Link
                    key={item}
                    href="/contact"
                    className="hover:text-[#2563EB] hover:translate-x-0.5 font-medium transition-all truncate py-0.5"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Why Choose Us — Editorial Split Layout */}
      <section className="bg-white border-b border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal direction="left" className="lg:col-span-5 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">
                WHY PARTNER WITH US
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                YOUR VISION. OUR TECHNOLOGY.{" "}
                <span className="text-[#2563EB]">YOUR SUCCESS.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#667085]">
                Businesses choose SR SOLUTIONS for direct technical
                accountability, clean architecture, and interfaces built around
                real customer outcomes rather than bloated templates.
              </p>

              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-5 space-y-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  Core Engineering Commitments
                </p>
                <ul className="space-y-2 text-sm text-[#101828]">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#2563EB] shrink-0" />
                    <span>Clear scope, milestones &amp; honest estimates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#2563EB] shrink-0" />
                    <span>Mobile-first UX &amp; technical SEO baked in</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#2563EB] shrink-0" />
                    <span>Server-validated security &amp; clean code handover</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t lg:border-t-0 lg:border-l border-[#E4E7EC] pt-8 lg:pt-0 lg:pl-10">
              {WHY_CHOOSE_US.map((benefit, idx) => (
                <Reveal key={benefit.number} delayMs={idx * 45}>
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#2563EB]">
                      {benefit.number} —
                    </span>
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-[#101828]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#667085]">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Portfolio Showcase */}
      <section className="bg-[#F8FAFC] border-b border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-3xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  PORTFOLIO SHOWCASE
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                  IDEAS TRANSFORMED INTO{" "}
                  <span className="text-[#2563EB]">DIGITAL EXPERIENCES.</span>
                </h2>
                <p className="text-sm text-[#667085]">
                  Explore our architecture capabilities below. Entries tagged{" "}
                  <span className="inline-flex items-center gap-1 rounded bg-white border border-[#DDD6FE] px-2 py-0.5 text-xs font-semibold text-[#7C3AED]">
                    <Sparkles className="h-3 w-3 text-[#7C3AED]" />
                    Demo Concept
                  </span>{" "}
                  are editable demonstration showcases illustrating solution
                  craftsmanship until client case studies are published via our
                  portfolio manager.
                </p>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED] transition-colors shrink-0"
              >
                <span>Open Full Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <PortfolioShowcase projects={projects} categories={categories} />
          </Reveal>
        </div>
      </section>

      {/* 6. Our Process 6-Step Delivery Workflow */}
      <section className="bg-white border-b border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">
                  HOW WE DELIVER
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                  FROM IDEA TO{" "}
                  <span className="text-[#2563EB]">REALITY.</span>
                </h2>
              </div>
              <Link
                href="/process"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED] transition-colors"
              >
                <span>Detailed Process Breakdown</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delayMs={index * 55}>
                <div className="group flex flex-col gap-4 rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-6 h-full hover:bg-white hover:border-[#2563EB]/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] font-mono text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                      {step.number}
                    </div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                      Stage {step.number}
                    </span>
                  </div>
                  <div className="space-y-2 flex-1">
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-[#101828]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#667085]">
                      {step.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E4E7EC]">
                    {step.outputs.map((out) => (
                      <span
                        key={out}
                        className="rounded border border-[#E4E7EC] bg-white px-2 py-0.5 text-[11px] font-medium text-[#101828]"
                      >
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="bg-[#F8FAFC] border-b border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="text-center space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                COMMON QUESTIONS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                FREQUENTLY ASKED{" "}
                <span className="text-[#2563EB]">QUESTIONS.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#667085] max-w-2xl mx-auto">
                Clear answers about our services, delivery timeline, pricing
                process, and post-launch support.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <FaqAccordion items={FAQS} />
          </Reveal>
        </div>
      </section>

      {/* 7. Conversion CTA Banner */}
      <CtaBanner
        headline={settings.ctaHeadline}
        description={settings.ctaDescription}
      />

      {/* 8. Contact Section */}
      <section className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                START A CONVERSATION
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#101828]">
                LET&apos;S DISCUSS YOUR{" "}
                <span className="text-[#2563EB]">NEXT BIG IDEA.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#667085]">
                Share your goals, timeline, or technical challenge. We review
                every inquiry carefully and follow up with clear next steps.
              </p>

              <div className="space-y-4 pt-2">
                <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 flex items-start gap-3.5 shadow-2xs transition-all hover:border-[#2563EB]/40 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${settings.businessEmail}`}
                      className="text-sm text-[#667085] hover:text-[#2563EB] transition-colors break-all"
                    >
                      {settings.businessEmail}
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 flex items-start gap-3.5 shadow-2xs transition-all hover:border-[#7C3AED]/40 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED] shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Phone / WhatsApp
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${settings.businessPhone.replace(/\s+/g, "")}`}
                        className="text-sm text-[#667085] hover:text-[#2563EB] transition-colors"
                      >
                        {settings.businessPhone}
                      </a>
                      <a
                        href={`https://wa.me/${settings.businessPhone.replace(/\D/g, "").length === 10 ? "91" + settings.businessPhone.replace(/\D/g, "") : settings.businessPhone.replace(/\D/g, "")}?text=${encodeURIComponent("Hello SR SOLUTIONS, I would like to discuss a project.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 flex items-start gap-3.5 shadow-2xs transition-all hover:border-[#06B6D4]/40 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ECFEFF] text-[#06B6D4] shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Location
                    </p>
                    <p className="text-sm text-[#667085]">
                      {settings.businessLocation}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-7">
              <ContactForm
                businessEmail={settings.businessEmail}
                businessPhone={settings.businessPhone}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

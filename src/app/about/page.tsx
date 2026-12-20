import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Target,
} from "lucide-react";
import { SrLogo } from "@/components/brand/SrLogo";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SR SOLUTIONS — our mission, vision, core values, and engineering approach to building websites, custom software, and web applications.",
  alternates: {
    canonical: "/about",
  },
};

const VALUES = [
  {
    title: "Creativity",
    description:
      "We challenge generic templates with original product thinking and sharp visual storytelling.",
  },
  {
    title: "Innovation",
    description:
      "We adopt modern web standards, cloud architectures, and automation to keep your business ahead.",
  },
  {
    title: "Quality",
    description:
      "Every interface, API, and database query is crafted with discipline, accessibility, and clean code.",
  },
  {
    title: "Reliability",
    description:
      "We architect resilient production systems backed by validation, monitoring, and long-term care.",
  },
  {
    title: "Professionalism",
    description:
      "Structured timelines, transparent communication, and respect for your business goals at every stage.",
  },
  {
    title: "Client Satisfaction",
    description:
      "We partner closely from concept to deployment to deliver digital products that drive real growth.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#EFF6FF] border-b border-[#DBEAFE] py-18 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="hero-enter font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            WHO WE ARE
          </p>
          <h1 className="hero-enter-1 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04] text-[#101828] max-w-4xl">
            INNOVATION MEETS{" "}
            <span className="text-[#2563EB]">CREATIVITY.</span>
          </h1>
          <p className="hero-enter-2 max-w-3xl text-base sm:text-lg leading-relaxed text-[#667085]">
            SR SOLUTIONS is a software and digital solutions company focused on
            helping businesses grow through technology, innovation, and
            creativity. From designing and developing professional websites to
            building custom software, web applications, and deploying digital
            solutions, we transform client ideas into powerful digital products.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="bg-white border-b border-[#E4E7EC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-7 space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DBEAFE] shadow-2xs">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                Our Mission
              </h2>
              <p className="text-sm leading-relaxed text-[#667085]">
                Combine creativity, technology, and innovation to deliver
                meaningful digital experiences that help businesses establish
                their online presence, improve productivity, and achieve their
                goals.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF]/70 p-7 space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#7C3AED] border border-[#EDE9FE] shadow-2xs">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                Our Vision
              </h2>
              <p className="text-sm leading-relaxed text-[#667085]">
                Become a trusted digital technology partner for businesses
                looking to grow and succeed in the modern digital world through
                dependable engineering and creative design.
              </p>
            </div>

            <div className="rounded-2xl border border-[#A5F3FC] bg-[#ECFEFF]/70 p-7 space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#06B6D4] border border-[#CFFAFE] shadow-2xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                Our Philosophy
              </h2>
              <p className="font-display text-lg font-bold text-[#101828] leading-snug">
                &ldquo;Your Ideas + Our Creativity = Powerful Digital
                Solutions.&rdquo;
              </p>
              <p className="text-xs uppercase tracking-widest text-[#2563EB] font-bold pt-1">
                Your Ideas. Our Creativity. Smart Solutions.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="space-y-6 pt-4">
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#101828]">
              OUR CORE <span className="text-[#2563EB]">VALUES</span>
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-6 hover:bg-white hover:border-[#2563EB]/40 transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#7C3AED]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold uppercase text-[#101828]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Brand Identity */}
      <section className="bg-[#F8FAFC] border-b border-[#E4E7EC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7C3AED]">
              OUR APPROACH
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#101828]">
              ENGINEERED FOR{" "}
              <span className="text-[#2563EB]">BUSINESS GROWTH.</span>
            </h2>
            <ul className="space-y-3 text-sm font-medium text-[#101828]">
              {[
                "Client-focused discovery before writing a single line of code",
                "Creative problem-solving tailored to real operational bottlenecks",
                "Professional full-stack development with TypeScript, React, and Next.js",
                "Reliable deployment, HTTPS hardening, and clear maintenance support",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/process"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E7EC] bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#101828] shadow-xs hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                <span>See Our 5-Step Process</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Brand Lockup Showcase */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 space-y-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-[#667085]">
                SR SOLUTIONS — Brand Identity Variations
              </p>
              <div className="rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <SrLogo variant="horizontal" theme="light" size="md" />
                <SrLogo variant="compact" theme="light" size="sm" />
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#101828] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <SrLogo variant="horizontal" theme="dark" size="md" />
                <SrLogo variant="compact" theme="dark" size="sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

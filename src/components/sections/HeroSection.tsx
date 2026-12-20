import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroShowcaseVisual } from "./HeroShowcaseVisual";

interface HeroSectionProps {
  eyebrow: string;
  description: string;
}

export function HeroSection({ eyebrow, description }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] border-b border-[#E4E7EC]">
      {/* Subtle architectural grid & soft blue/violet ambient highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-animated"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/5 h-[440px] w-[440px] rounded-full bg-[#2563EB]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[380px] w-[380px] rounded-full bg-[#7C3AED]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Column with staggered entrance */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-7">
            <div className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-1.5 shadow-xs">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#2563EB] animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                {eyebrow}
              </span>
            </div>

            <h1 className="hero-enter-1 font-display text-4xl sm:text-5xl xl:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#101828]">
              CUSTOM{" "}
              <span className="text-[#2563EB]">WEBSITES</span>, SOFTWARE &amp;{" "}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                WEB APPS
              </span>{" "}
              BUILT FOR BUSINESS GROWTH.
            </h1>

            <p className="hero-enter-2 max-w-xl text-base sm:text-lg leading-relaxed text-[#667085]">
              {description} Designed for startups, growing businesses, and
              established teams seeking faster online presence, streamlined
              workflows, and dependable engineering.
            </p>

            {/* Value highlights */}
            <ul className="hero-enter-3 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm font-medium text-[#101828]">
              {[
                "Websites, E-Commerce & Web Apps",
                "Tailored Software & UI/UX Design",
                "SEO, Speed & Security Hardened",
                "End-to-End Delivery & Support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#2563EB] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="hero-enter-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="btn-brand-gradient group inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#101828] shadow-xs hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Our Work</span>
              </Link>
            </div>
          </div>

          {/* Right Studio 3D Animated Showcase */}
          <div className="lg:col-span-6 xl:col-span-6 hero-card-enter">
            <HeroShowcaseVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

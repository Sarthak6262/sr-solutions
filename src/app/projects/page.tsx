import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getCategories, getPublicProjects } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore websites, web applications, custom software, UI/UX designs, and e-commerce solutions crafted by SR SOLUTIONS.",
  alternates: {
    canonical: "/projects",
  },
};

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([
    getPublicProjects(),
    getCategories(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#EFF6FF] border-b border-[#E4E7EC] py-18 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="hero-enter font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            PORTFOLIO
          </p>
          <h1 className="hero-enter-1 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04] text-[#101828] max-w-4xl">
            IDEAS TRANSFORMED INTO{" "}
            <span className="text-[#2563EB]">DIGITAL EXPERIENCES.</span>
          </h1>
          <p className="hero-enter-2 max-w-3xl text-base sm:text-lg text-[#667085]">
            Browse our digital product architecture, custom software systems,
            and UI/UX showcases. Entries badged{" "}
            <span className="inline-flex items-center gap-1 rounded-md bg-white border border-[#DDD6FE] px-2.5 py-0.5 text-xs font-semibold text-[#7C3AED]">
              <Sparkles className="h-3 w-3 text-[#7C3AED]" />
              Demo Concept
            </span>{" "}
            are demonstration samples editable via the Admin Dashboard until
            live client projects are added.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioShowcase projects={projects} categories={categories} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/services-data";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover our six-stage software and website delivery workflow: Discovery, Planning & UI/UX Design, Development, Testing & QA, Deployment, and Maintenance & Support.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#F5F3FF] border-b border-[#E4E7EC] py-18 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="hero-enter font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">
            OUR METHODOLOGY
          </p>
          <h1 className="hero-enter-1 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04] text-[#101828] max-w-4xl">
            FROM IDEA TO <span className="text-[#2563EB]">REALITY.</span>
          </h1>
          <p className="hero-enter-2 max-w-3xl text-base sm:text-lg text-[#667085]">
            A transparent, structured five-stage engineering workflow designed to
            eliminate guesswork and ship reliable digital products on schedule.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 70}>
              <div className="group rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-start gap-6 hover:border-[#2563EB]/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] font-mono text-xl font-bold text-white shadow-md shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                  {step.number}
                </div>
              <div className="space-y-4 flex-1">
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
                    {step.number} — {step.title}
                  </h2>
                  <p className="mt-2 text-base text-[#667085]">
                    {step.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {step.outputs.map((output) => (
                    <span
                      key={output}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#101828]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span>{output}</span>
                    </span>
                  ))}
                </div>
              </div>
              </div>
            </Reveal>
          ))}

          <div className="pt-6 text-center">
            <Link
              href="/contact"
              className="btn-brand-gradient inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-bold uppercase tracking-wider"
            >
              <span>Begin Step 01 — Understand</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

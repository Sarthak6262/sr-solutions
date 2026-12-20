import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SR SOLUTIONS services: Website Design & Development, Custom Software Development, UI/UX Design, Web & E-Commerce Applications, Deployment, SEO & Maintenance, and Business Automation.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#F5F3FF] border-b border-[#E4E7EC] py-18 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="hero-enter font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            OUR SERVICES
          </p>
          <h1 className="hero-enter-1 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04] text-[#101828] max-w-4xl">
            SMART SOLUTIONS.{" "}
            <span className="text-[#2563EB]">POWERFUL RESULTS.</span>
          </h1>
          <p className="hero-enter-2 max-w-3xl text-base sm:text-lg text-[#667085]">
            End-to-end software design, engineering, automation, and production
            support tailored around your exact business goals.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 65}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC]/60 p-7 sm:p-8 transition-all duration-300 hover:bg-white hover:border-[#2563EB]/50 hover:shadow-xl hover:shadow-blue-950/5 hover:-translate-y-1">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white group-hover:scale-105">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#7C3AED] bg-[#F5F3FF] border border-[#DDD6FE] rounded-md px-2.5 py-1">
                      SERVICE 0{idx + 1}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#101828]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                    {service.longDescription}
                  </p>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-[#E4E7EC] bg-white p-3.5 text-xs">
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#7C3AED]">
                        Problem Solved
                      </p>
                      <p className="mt-1 text-[#667085] leading-relaxed">
                        {service.problemSolved}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#2563EB]">
                        Business Benefit
                      </p>
                      <p className="mt-1 text-[#667085] leading-relaxed">
                        {service.businessBenefit}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Key Deliverables
                    </p>
                    <ul className="space-y-2 text-sm text-[#667085]">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E4E7EC] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                      className="btn-electric rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.shortTitle,
    description: service.longDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#F5F3FF] border-b border-[#E4E7EC] py-16 lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#667085] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#BFDBFE] bg-white text-[#2563EB] shadow-xs">
              <ServiceIcon name={service.iconName} className="h-7 w-7" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#2563EB]">
              SR SOLUTIONS CAPABILITY
            </p>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.02] text-[#101828] max-w-4xl">
            {service.title}
          </h1>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#667085]">
            {service.longDescription}
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
              className="btn-brand-gradient inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-bold uppercase tracking-wider"
            >
              <span>Start a {service.shortTitle} Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-[#E4E7EC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-7 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
                What&apos;s Included
              </h2>
              <ul className="space-y-3.5 text-sm text-[#101828]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 space-y-2">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                  Problem It Solves
                </p>
                <p className="text-sm leading-relaxed text-[#667085]">
                  {service.problemSolved}
                </p>
              </div>
              <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/50 p-6 space-y-2">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Business Outcome
                </p>
                <p className="text-sm leading-relaxed text-[#101828]">
                  {service.businessBenefit}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-7 space-y-4">
              <h2 className="font-display text-lg font-bold uppercase text-[#101828]">
                Core Stack &amp; Tooling
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#BFDBFE] bg-white px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF]/60 p-7 space-y-4">
              <h2 className="font-display text-lg font-bold uppercase text-[#101828]">
                Ideal For
              </h2>
              <ul className="space-y-2.5 text-sm text-[#667085]">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#7C3AED] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group rounded-2xl border border-[#E4E7EC] bg-white p-6 hover:border-[#2563EB]/50 hover:shadow-md transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] mb-4">
                  <ServiceIcon name={item.iconName} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold uppercase text-[#101828] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

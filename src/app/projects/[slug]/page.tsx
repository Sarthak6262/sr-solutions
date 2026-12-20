import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { getProjectBySlug, getPublicProjects } from "@/lib/store";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = await getPublicProjects();
  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) =>
      a.categorySlug === project.categorySlug &&
      b.categorySlug !== project.categorySlug
        ? -1
        : 1
    )
    .slice(0, 3);

  const screenshots =
    project.screenshots.length > 0 ? project.screenshots : [project.imageUrl];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#EFF6FF] border-b border-[#E4E7EC] py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#667085] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              {project.categoryName}
            </span>
            {project.isDemo ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F5F3FF] border border-[#DDD6FE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
                <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" />
                <span>Demonstration Showcase (Sample Entry)</span>
              </span>
            ) : (
              <span className="rounded-md bg-[#ECFEFF] border border-[#A5F3FC] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0891B2]">
                Client Project
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.02] text-[#101828] max-w-4xl">
            {project.name}
          </h1>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#667085]">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-gradient inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
              >
                <span>Open Live Project</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <Link
              href={`/contact?service=${encodeURIComponent(project.categoryName)}`}
              className="btn-electric inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Showcase Image */}
      <section className="bg-[#F8FAFC] border-b border-[#E4E7EC] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-xl shadow-slate-900/5">
            <Image
              src={project.imageUrl}
              alt={`${project.name} primary preview`}
              fill
              priority
              data-nopin="nopin"
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          {/* Overview & Metadata Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-8 shadow-2xs space-y-4">
                <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
                  Project Overview
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                  {project.overview || project.shortDescription}
                </p>
              </div>

              {project.objectives.length > 0 && (
                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-8 shadow-2xs space-y-4">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
                    Project Objectives
                  </h2>
                  <ul className="space-y-3 text-sm sm:text-base text-[#101828]">
                    {project.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges.length > 0 && (
                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-8 shadow-2xs space-y-4">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
                    Engineering Challenges
                  </h2>
                  <ul className="space-y-3 text-sm sm:text-base text-[#667085]">
                    {project.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-3">
                        <TriangleAlert className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.solution && (
                <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-7 sm:p-8 space-y-4">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#101828]">
                    SR SOLUTIONS Architecture &amp; Solution
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#101828]">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-2xs space-y-5">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101828] border-b border-[#E4E7EC] pb-3">
                  Project Specifications
                </h3>

                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[#667085]">
                    Client / Project Type
                  </p>
                  <p className="text-sm font-semibold text-[#101828]">
                    {project.clientOrType || "Client Project"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[#667085]">
                    Category
                  </p>
                  <p className="text-sm font-semibold text-[#2563EB]">
                    {project.categoryName}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs uppercase tracking-wider text-[#667085]">
                    Technologies Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#101828]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {screenshots.length > 1 && (
                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-2xs space-y-4">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#2563EB]" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101828]">
                      Gallery Screens
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {screenshots.map((shot, idx) => (
                      <div
                        key={`${shot}-${idx}`}
                        className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E4E7EC]"
                      >
                        <Image
                          src={shot}
                          alt={`${project.name} screen ${idx + 1}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#101828]">
                Related <span className="text-[#2563EB]">Projects</span>
              </h2>
              <Link
                href="/projects"
                className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED] transition-colors"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] overflow-hidden hover:bg-white hover:border-[#2563EB]/50 hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[16/10] bg-white border-b border-[#E4E7EC]">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {item.categoryName}
                    </span>
                    <h3 className="font-display text-lg font-bold uppercase text-[#101828] group-hover:text-[#2563EB] transition-colors">
                      {item.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}

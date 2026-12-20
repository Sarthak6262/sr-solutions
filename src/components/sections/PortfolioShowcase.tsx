"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/types";

interface PortfolioShowcaseProps {
  projects: Project[];
  categories: ProjectCategory[];
  limit?: number;
}

export function PortfolioShowcase({
  projects,
  categories,
  limit,
}: PortfolioShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filterButtons = useMemo(() => {
    const base = [{ slug: "all", name: "All Projects" }];
    return [...base, ...categories.map((c) => ({ slug: c.slug, name: c.name }))];
  }, [categories]);

  const filteredProjects = useMemo(() => {
    const list =
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.categorySlug === activeCategory);
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [projects, activeCategory, limit]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {filterButtons.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 border ${
                isActive
                  ? "bg-[#2563EB] text-white border-[#2563EB] shadow-md shadow-blue-600/20"
                  : "bg-white text-[#667085] border-[#E4E7EC] hover:border-[#2563EB]/50 hover:text-[#101828]"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-[#E4E7EC] bg-white p-10 text-center shadow-xs">
          <p className="font-display text-lg font-bold uppercase text-[#101828]">
            No projects in this category yet
          </p>
          <p className="mt-2 text-sm text-[#667085]">
            Select another category or add new projects from the SR SOLUTIONS
            Admin Dashboard.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-xs transition-all duration-300 hover:border-[#2563EB]/50 hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E4E7EC]">
                <Image
                  src={project.imageUrl}
                  alt={`${project.name} — ${project.categoryName} showcase`}
                  fill
                  data-nopin="nopin"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Full-area clickable link without wrapping Image directly in <a> */}
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${project.name} case study`}
                  className="absolute inset-0 z-10"
                />

                {/* Category & Demo Badges */}
                <div className="pointer-events-none relative z-20 p-3 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-white/95 backdrop-blur-xs border border-[#BFDBFE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] shadow-xs">
                    {project.categoryName}
                  </span>
                  {project.isDemo && (
                    <span
                      title="Demonstration sample entry — editable via Admin Dashboard"
                      className="inline-flex items-center gap-1 rounded-md bg-white/95 backdrop-blur-xs border border-[#DDD6FE] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#7C3AED] shadow-xs"
                    >
                      <Sparkles className="h-3 w-3 text-[#7C3AED]" />
                      Demo Concept
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-[#101828] group-hover:text-[#2563EB] transition-colors">
                    {project.name}
                  </h3>
                </Link>

                <p className="mt-2.5 text-sm leading-relaxed text-[#667085] line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Tech Stack Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#101828]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#E4E7EC]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#7C3AED] transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#101828] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#667085]">
                      Case Study
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

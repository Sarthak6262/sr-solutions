"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { SrLogo } from "@/components/brand/SrLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E4E7EC]">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            aria-label="SR SOLUTIONS Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md"
          >
            <SrLogo variant="horizontal" theme="light" size="sm" />
          </Link>

          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative text-sm font-semibold transition-colors duration-200 py-1.5 ${
                    active
                      ? "text-[#2563EB]"
                      : "text-[#101828] hover:text-[#2563EB]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full transition-transform duration-300 origin-left ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/process"
            className={`hidden md:inline-flex text-xs font-semibold tracking-wider uppercase transition-colors px-3 py-2 ${
              pathname.startsWith("/process")
                ? "text-[#2563EB]"
                : "text-[#667085] hover:text-[#101828]"
            }`}
          >
            Our Process
          </Link>
          <Link
            href="/contact"
            className="btn-brand-gradient hidden sm:inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <span>START A PROJECT</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-2.5 text-[#101828] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#E4E7EC] bg-white ${
          mobileOpen ? "max-h-[460px] opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-4 py-5 space-y-1.5">
          {[...NAV_LINKS, { href: "/process", label: "Our Process" }].map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]"
                    : "text-[#101828] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 opacity-50" />
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#E4E7EC]">
            <Link
              href="/contact"
              className="btn-brand-gradient flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-xs font-bold uppercase tracking-wider"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

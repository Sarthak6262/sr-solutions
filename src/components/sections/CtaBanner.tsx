import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  headline?: string;
  description?: string;
}

export function CtaBanner({
  headline = "HAVE AN IDEA? LET'S MAKE IT REALITY.",
  description = "Your business deserves a powerful digital presence. Let's work together to build something amazing.",
}: CtaBannerProps) {
  const parts = headline.split("REALITY");
  const hasReality = parts.length > 1;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#101828] via-[#172554] to-[#2563EB] py-20 lg:py-24 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#06B6D4]/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#7C3AED]/25 blur-[90px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#06B6D4]">
          SR SOLUTIONS — READY TO LAUNCH
        </p>

        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.04] text-white">
          {hasReality ? (
            <>
              {parts[0]}
              <span className="text-[#06B6D4]">REALITY</span>
              {parts.slice(1).join("REALITY")}
            </>
          ) : (
            headline
          )}
        </h2>

        <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-200">
          {description}
        </p>

        <div className="pt-3">
          <Link
            href="/contact"
            className="btn-orange inline-flex items-center gap-3 rounded-lg px-8 py-4 text-sm font-bold uppercase tracking-wider"
          >
            <span>START YOUR PROJECT</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

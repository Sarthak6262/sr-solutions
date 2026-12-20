"use client";

import React from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="min-h-[65vh] bg-[#F8FAFC] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full rounded-2xl border border-[#E4E7EC] bg-white p-8 text-center shadow-sm space-y-5">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
          UNEXPECTED APPLICATION ERROR
        </p>
        <h1 className="font-display text-3xl font-bold uppercase text-[#101828]">
          Something Went Wrong
        </h1>
        <p className="text-sm text-[#667085]">
          We encountered a temporary issue rendering this page. Please retry or
          return home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="btn-electric inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#101828] hover:border-[#2563EB]"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}

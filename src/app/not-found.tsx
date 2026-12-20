import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
      />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-[#2563EB]">
          ERROR // 404
        </p>
        <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#101828]">
          PAGE NOT <span className="text-[#2563EB]">FOUND.</span>
        </h1>
        <p className="text-base text-[#667085] max-w-xl mx-auto">
          The route you requested does not exist or may have been moved. Return
          to the SR SOLUTIONS homepage or explore our portfolio.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-brand-gradient inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E4E7EC] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#101828] shadow-xs hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Explore Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

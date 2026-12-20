"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import { SrLogo } from "@/components/brand/SrLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        setError(data.error || "Sign in failed. Verify your credentials.");
        return;
      }

      const rawRedirect =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("redirect")
          : null;
      const safeRedirect =
        rawRedirect && rawRedirect.startsWith("/admin")
          ? rawRedirect
          : "/admin";

      router.push(safeRedirect);
      router.refresh();
    } catch {
      setError("Network error while authenticating.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative min-h-[80vh] bg-[#F8FAFC] flex items-center justify-center px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-9 shadow-xl shadow-slate-900/5 space-y-6">
        <div className="flex items-center justify-between">
          <SrLogo variant="compact" theme="light" size="sm" />
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
            <Lock className="h-3 w-3" />
            Protected
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-bold uppercase text-[#101828]">
            Administrator Sign In
          </h1>
          <p className="text-xs text-[#667085]">
            Private management portal for SR SOLUTIONS portfolio, inquiries, and
            site configuration.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
          >
            <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@srsolutions.dev"
              className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-brand-gradient flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold uppercase tracking-wider disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>
        </form>

        <div className="pt-2 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#667085]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Website</span>
          </Link>
          <span>No public registration</span>
        </div>
      </div>
    </section>
  );
}

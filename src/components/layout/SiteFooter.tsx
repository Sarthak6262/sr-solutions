import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import { SrLogo } from "@/components/brand/SrLogo";
import { SERVICES } from "@/lib/services-data";
import type { SiteSettings } from "@/lib/types";

interface SiteFooterProps {
  settings: SiteSettings;
}

function SocialSvg({
  kind,
}: {
  kind: "LinkedIn" | "Instagram" | "Facebook" | "GitHub" | "X";
}) {
  switch (kind) {
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2 2 0 1 0 5.25 7.5A2 2 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.22C2 16.73 4.87 20.56 8.84 21.91C9.34 22 9.52 21.69 9.52 21.42C9.52 21.18 9.51 20.38 9.51 19.53C7 20 6.35 18.9 6.15 18.33C6.04 18.04 5.55 17.15 5.12 16.91C4.77 16.72 4.27 16.25 5.11 16.24C5.9 16.23 6.46 16.98 6.65 17.29C7.55 18.84 8.99 18.4 9.56 18.14C9.65 17.48 9.91 17.03 10.2 16.77C7.98 16.51 5.66 15.63 5.66 11.73C5.66 10.62 6.05 9.7 6.68 8.99C6.58 8.73 6.23 7.68 6.78 6.27C6.78 6.27 7.62 6 9.53 7.31C10.33 7.08 11.18 6.97 12.03 6.97C12.88 6.97 13.73 7.08 14.53 7.31C16.44 5.99 17.28 6.27 17.28 6.27C17.83 7.68 17.48 8.73 17.38 8.99C18.01 9.7 18.4 10.61 18.4 11.73C18.4 15.64 16.07 16.51 13.85 16.77C14.22 17.09 14.54 17.71 14.54 18.67C14.54 20.04 14.53 21.08 14.53 21.42C14.53 21.69 14.71 22.01 15.22 21.91C19.15 20.56 22 16.73 22 12.22C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.24 2.25H21.55L14.32 10.51L22.83 21.75H16.17L10.95 14.93L4.99 21.75H1.68L9.41 12.91L1.25 2.25H8.08L12.79 8.48L18.24 2.25ZM17.08 19.77H18.91L7.08 4.13H5.12L17.08 19.77Z" />
        </svg>
      );
  }
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const socialLinks: {
    label: "LinkedIn" | "Instagram" | "Facebook" | "GitHub" | "X";
    url: string;
  }[] = [
    { label: "LinkedIn", url: settings.linkedinUrl },
    { label: "Instagram", url: settings.instagramUrl },
    { label: "Facebook", url: settings.facebookUrl },
    { label: "GitHub", url: settings.githubUrl },
    { label: "X", url: settings.xUrl },
  ].filter(
    (
      item
    ): item is {
      label: "LinkedIn" | "Instagram" | "Facebook" | "GitHub" | "X";
      url: string;
    } => Boolean(item.url)
  );

  return (
    <footer className="bg-gradient-to-br from-[#101828] via-[#14203B] to-[#172554] text-white border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="SR SOLUTIONS Home" className="inline-block">
              <SrLogo variant="horizontal" theme="dark" size="sm" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              SR SOLUTIONS is a software development and digital solutions
              company transforming client ideas into scalable websites, custom
              software, web applications, and digital experiences.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
              <span>Your Ideas. Our Creativity. Smart Solutions.</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#06B6D4]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Projects" },
                { href: "/process", label: "Our Process" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#06B6D4] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#06B6D4]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#06B6D4] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#06B6D4]">
              Contact &amp; Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.businessEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.businessEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                <a
                  href={`tel:${settings.businessPhone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.businessPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                <span>{settings.businessLocation}</span>
              </li>
            </ul>

            <div className="pt-2">
              {socialLinks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-[#06B6D4] hover:text-[#06B6D4] transition-colors"
                    >
                      <SocialSvg kind={social.label} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  Social channels can be linked in the Admin Settings panel.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p className="text-xs text-slate-300">
              © 2026 SR SOLUTIONS. All Rights Reserved.
            </p>
            <p className="font-display text-xs font-bold tracking-wider uppercase text-[#06B6D4]">
              YOUR IDEAS. OUR CREATIVITY. DIGITAL SOLUTIONS THAT DRIVE GROWTH.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#06B6D4] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

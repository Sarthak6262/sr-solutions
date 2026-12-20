"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  businessPhone: string;
}

export function FloatingWhatsApp({ businessPhone }: FloatingWhatsAppProps) {
  const pathname = usePathname();

  // Hide on protected admin pages
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const digits = businessPhone.replace(/\D/g, "");
  if (!digits || digits.length < 7) {
    return null;
  }

  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const href = `https://wa.me/${normalized}?text=${encodeURIComponent(
    "Hello SR SOLUTIONS, I would like to discuss a software or website project."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SR SOLUTIONS on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-950/20 hover:bg-[#15803D] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-4.5 w-4.5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

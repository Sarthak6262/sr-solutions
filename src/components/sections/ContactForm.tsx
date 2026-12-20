"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { SERVICES } from "@/lib/services-data";

interface ContactFormProps {
  defaultService?: string;
  businessEmail?: string;
  businessPhone?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  website: string; // honeypot
}

const BUDGET_OPTIONS = [
  "Not decided yet",
  "Under $1,500",
  "$1,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
];

const TIMELINE_OPTIONS = [
  "Flexible",
  "ASAP (2–4 weeks)",
  "1–2 months",
  "2–3+ months",
];

function toWhatsappDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits || "919834375622";
}

export function ContactForm({
  defaultService = "",
  businessEmail = "sarthakwakchaure2058@gmail.com",
  businessPhone = "+91 9834375622",
}: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: defaultService || SERVICES[0].shortTitle,
    budget: "",
    timeline: "",
    description: "",
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    inquiryId?: string;
    emailDelivered?: boolean;
    whatsappHref: string;
    mailtoHref: string;
  } | null>(null);

  const lastSubmissionRef = useRef<{ signature: string; at: number } | null>(
    null
  );

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setErrorMessage(null);
    setSuccessInfo(null);

    if (form.fullName.trim().length < 2) {
      setErrorMessage("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!/^[+\d\s().-]{7,30}$/.test(form.phone.trim())) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }
    if (form.description.trim().length < 15) {
      setErrorMessage(
        "Please share at least 15 characters about your project requirements."
      );
      return;
    }

    const signature = `${form.email.trim().toLowerCase()}|${form.service}|${form.description.trim()}`;
    if (
      lastSubmissionRef.current &&
      lastSubmissionRef.current.signature === signature &&
      Date.now() - lastSubmissionRef.current.at < 60_000
    ) {
      setErrorMessage(
        "This exact enquiry was just submitted. Please wait a moment or adjust your message if sending a new request."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
        inquiryId?: string;
        emailDelivered?: boolean;
        targetEmail?: string;
        targetPhone?: string;
      };

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.error ||
            "We could not submit your inquiry right now. Please try again."
        );
        return;
      }

      lastSubmissionRef.current = { signature, at: Date.now() };

      const recipientEmail = data.targetEmail || businessEmail;
      const recipientPhone = data.targetPhone || businessPhone;
      const waDigits = toWhatsappDigits(recipientPhone);

      const summaryText = [
        `Hello SR SOLUTIONS,`,
        `Name: ${form.fullName.trim()}`,
        form.company.trim() ? `Company: ${form.company.trim()}` : null,
        `Email: ${form.email.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Service: ${form.service}`,
        form.budget ? `Budget: ${form.budget}` : null,
        form.timeline ? `Timeline: ${form.timeline}` : null,
        `Project Details: ${form.description.trim()}`,
        data.inquiryId ? `Reference ID: ${data.inquiryId}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
        summaryText
      )}`;
      const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
        `Project Inquiry: ${form.service} — ${form.fullName.trim()}`
      )}&body=${encodeURIComponent(summaryText)}`;

      setSuccessInfo({
        message:
          data.message ||
          "Your inquiry has been received. We will review your project details and respond shortly.",
        inquiryId: data.inquiryId,
        emailDelivered: data.emailDelivered,
        whatsappHref,
        mailtoHref,
      });

      setForm({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        service: defaultService || SERVICES[0].shortTitle,
        budget: "",
        timeline: "",
        description: "",
        website: "",
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your inquiry. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      {/* Anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successInfo && (
        <div
          role="status"
          className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 sm:p-5 text-sm text-[#101828] space-y-3"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">{successInfo.message}</p>
              {successInfo.inquiryId && (
                <p className="text-xs text-[#667085]">
                  Reference ID:{" "}
                  <span className="font-mono font-semibold text-[#2563EB]">
                    {successInfo.inquiryId}
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1 pl-8">
            <a
              href={successInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#15803D] transition-colors"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Send on WhatsApp ({businessPhone})</span>
            </a>
            {!successInfo.emailDelivered && (
              <a
                href={successInfo.mailtoHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-white px-3.5 py-2 text-xs font-bold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send via Email App</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Full Name <span className="text-[#F97316]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Business Email <span className="text-[#F97316]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Phone Number <span className="text-[#F97316]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 98343 75622"
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="company"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Company / Business Name{" "}
            <span className="text-[#667085]">(Optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            placeholder="Your company name"
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="space-y-2">
          <label
            htmlFor="service"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Service Required <span className="text-[#F97316]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={(e) => updateField("service", e.target.value)}
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.shortTitle}>
                {s.shortTitle}
              </option>
            ))}
            <option value="Full Digital Transformation">
              Full Digital Transformation
            </option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="budget"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Project Budget <span className="text-[#667085]">(Optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          >
            <option value="">Select range</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="timeline"
            className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
          >
            Timeline <span className="text-[#667085]">(Optional)</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            value={form.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors"
          >
            <option value="">Select timeline</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="description"
          className="block text-xs font-bold uppercase tracking-wider text-[#101828]"
        >
          Project Description <span className="text-[#F97316]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Tell us about your business goals, key features needed, and any reference examples..."
          className="w-full rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#101828] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-colors resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <p className="text-xs text-[#667085]">
          Your details remain strictly confidential. See our{" "}
          <a
            href="/privacy-policy"
            className="text-[#2563EB] font-medium underline underline-offset-4 hover:text-[#7C3AED]"
          >
            Privacy Policy
          </a>
          .
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="btn-electric inline-flex items-center justify-center gap-2.5 rounded-lg px-8 py-3.5 text-sm font-bold uppercase tracking-wider disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

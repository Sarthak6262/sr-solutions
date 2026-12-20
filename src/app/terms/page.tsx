import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing use of the SR SOLUTIONS website and engagement inquiries.",
  alternates: {
    canonical: "/terms",
  },
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-[#F8FAFC] py-16 lg:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-10 shadow-xs space-y-8">
          <div className="space-y-3 border-b border-[#E4E7EC] pb-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#2563EB]">
              LEGAL TERMS
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#101828]">
              TERMS &amp; CONDITIONS
            </h1>
            <p className="text-xs text-[#667085]">
              Effective Date: December 2026 • SR SOLUTIONS
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#667085]">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using the SR SOLUTIONS website, you agree to
                comply with these Terms and Conditions and all applicable laws.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                2. Intellectual Property &amp; Demonstration Showcases
              </h2>
              <p>
                All SR SOLUTIONS branding, geometric logos, custom copy, code
                architecture, and showcase graphics remain the intellectual
                property of SR SOLUTIONS unless transferred via a signed client
                agreement. Portfolio items marked as Demonstration Showcases
                represent sample architectural capabilities rather than live
                third-party client deployments.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                3. Project Inquiries &amp; Agreements
              </h2>
              <p>
                Submitting a project inquiry form does not create a binding
                service contract. All software development, design, and
                deployment engagements are governed by separate written
                proposals and mutual service agreements detailing scope,
                milestones, and deliverables.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                4. Acceptable Use
              </h2>
              <p>
                You agree not to attempt unauthorized access to protected
                administrative endpoints, bypass rate limits, inject malicious
                payloads, or disrupt website availability.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                5. Contact
              </h2>
              <p>
                Questions about these Terms may be directed to{" "}
                <a
                  href={`mailto:${settings.businessEmail}`}
                  className="text-[#2563EB] font-medium underline underline-offset-4"
                >
                  {settings.businessEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

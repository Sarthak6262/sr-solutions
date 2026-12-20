import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy describing how SR SOLUTIONS collects, stores, and protects contact inquiry data.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-[#F8FAFC] py-16 lg:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 sm:p-10 shadow-xs space-y-8">
          <div className="space-y-3 border-b border-[#E4E7EC] pb-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#2563EB]">
              LEGAL &amp; DATA PROTECTION
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#101828]">
              PRIVACY POLICY
            </h1>
            <p className="text-xs text-[#667085]">
              Effective Date: December 2026 • SR SOLUTIONS
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#667085]">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                1. Information We Collect
              </h2>
              <p>
                When you submit a project inquiry through our website, SR
                SOLUTIONS collects the information you voluntarily provide: your
                full name, email address, phone number, selected service,
                optional estimated budget, and project description.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                2. How We Use Your Information
              </h2>
              <p>
                We use submitted inquiry details strictly to communicate with
                you, scope your requested software or digital solution, prepare
                proposals, and provide requested support. We do not sell, rent,
                or trade personal information to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                3. Cookies &amp; Authentication
              </h2>
              <p>
                Public browsing of SR SOLUTIONS does not require tracking
                cookies. Essential HTTP-only session cookies are used
                exclusively for protected administrator authentication on the
                internal management portal.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                4. Security &amp; Retention
              </h2>
              <p>
                Inquiry submissions are validated, sanitized, rate-limited, and
                transmitted over HTTPS. Access to stored inquiries is restricted
                to authenticated administrators. You may request deletion or
                correction of your inquiry records at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                5. Contact Regarding Privacy
              </h2>
              <p>
                For privacy questions or data deletion requests, contact us at{" "}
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

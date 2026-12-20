import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FAQS } from "@/lib/services-data";
import { getSiteSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Discuss your website, custom software, web application, or UI/UX design project with SR SOLUTIONS.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, settings] = await Promise.all([
    searchParams,
    getSiteSettings(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-white border-b border-[#E4E7EC] py-16 lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-[#06B6D4]/12 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-[#7C3AED]/10 blur-[100px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="hero-enter font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            CONTACT SR SOLUTIONS
          </p>
          <h1 className="hero-enter-1 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04] text-[#101828] max-w-4xl">
            LET&apos;S DISCUSS YOUR{" "}
            <span className="text-[#2563EB]">NEXT BIG IDEA.</span>
          </h1>
          <p className="hero-enter-2 max-w-2xl text-base sm:text-lg text-[#667085]">
            Tell us what you want to build. Every inquiry is validated
            server-side and routed directly to our team.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#E4E7EC] bg-white p-7 shadow-xs space-y-6">
              <h2 className="font-display text-xl font-bold uppercase text-[#101828]">
                Direct Contact Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Email
                    </p>
                    <a
                      href={`mailto:${settings.businessEmail}`}
                      className="text-sm text-[#667085] hover:text-[#2563EB] transition-colors break-all"
                    >
                      {settings.businessEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED] shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Phone / WhatsApp
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${settings.businessPhone.replace(/\s+/g, "")}`}
                        className="text-sm text-[#667085] hover:text-[#2563EB] transition-colors"
                      >
                        {settings.businessPhone}
                      </a>
                      <a
                        href={`https://wa.me/${settings.businessPhone.replace(/\D/g, "").length === 10 ? "91" + settings.businessPhone.replace(/\D/g, "") : settings.businessPhone.replace(/\D/g, "")}?text=${encodeURIComponent("Hello SR SOLUTIONS, I would like to discuss a project.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ECFEFF] text-[#06B6D4] shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#101828]">
                      Location
                    </p>
                    <p className="text-sm text-[#667085]">
                      {settings.businessLocation}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-7 space-y-3">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#101828]">
                  Data &amp; Privacy Notice
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#667085]">
                Your contact information and project brief are used solely to
                evaluate and respond to your inquiry. We never sell or share
                client submissions with third parties.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              defaultService={service || ""}
              businessEmail={settings.businessEmail}
              businessPhone={settings.businessPhone}
            />
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-[#E4E7EC] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#101828] text-center">
            Enquiry &amp; Project <span className="text-[#2563EB]">FAQs</span>
          </h2>
          <FaqAccordion items={FAQS.slice(0, 4)} />
        </div>
      </section>
    </>
  );
}

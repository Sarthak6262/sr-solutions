import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { getSiteSettings } from "@/lib/store";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SR SOLUTIONS | Software Development & Digital Solutions",
    template: "%s | SR SOLUTIONS",
  },
  description:
    "SR SOLUTIONS transforms ideas into powerful digital experiences through website development, custom software, web applications, UI/UX design, and innovative technology solutions.",
  keywords: [
    "SR SOLUTIONS",
    "software development company",
    "website development",
    "custom software development",
    "web application development",
    "UI UX design",
    "business automation",
    "digital solutions",
  ],
  authors: [{ name: "SR SOLUTIONS" }],
  creator: "SR SOLUTIONS",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SR SOLUTIONS",
    title: "SR SOLUTIONS | Software Development & Digital Solutions",
    description:
      "Your Ideas. Our Creativity. Smart Solutions. Custom software, websites, web applications, and UI/UX engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SR SOLUTIONS | Software Development & Digital Solutions",
    description:
      "Your Ideas. Our Creativity. Smart Solutions. Digital solutions that drive growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#101828] selection:bg-[#2563EB]/15 selection:text-[#101828]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <FloatingWhatsApp businessPhone={settings.businessPhone} />
      </body>
    </html>
  );
}

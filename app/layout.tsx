import type { Metadata } from "next";
import {
  Caveat,
  Inter,
  Noto_Sans_Kannada,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LodgingJsonLd } from "@/components/LodgingJsonLd";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SITE_URL, site } from "@/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kannada",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | Hostel Opposite Tumkur University`,
    template: `%s | ${site.name}`,
  },
  description:
    "Shri Sarva Boys & Girls PG — safe, comfortable, and affordable PG and hostel for boys & girls opposite Tumkur University in Siddaganga Badavane, Tumakuru. Rated 4.9/5 with AC rooms, 24x7 CCTV, 24-hour hot water, and mess facility. Rent from ₹5,000/month.",
  keywords: [...site.seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} | Opposite Tumkur University`,
    description:
      "Rated 4.9/5 Boys & Girls PG in Siddaganga Badavane, Tumakuru with AC rooms, 24x7 CCTV, attached bathrooms, free Wi-Fi, 24-hour hot water, and mess facility. Rent from ₹5,000/month.",
    images: [
      {
        url: "/images/og-preview.webp",
        width: 1200,
        height: 630,
        alt: "Shri Sarva Boys & Girls PG opposite Tumkur University, Tumakuru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Opposite Tumkur University`,
    description:
      "Rated 4.9/5 Boys & Girls PG and hostel on BH Road, Tumakuru. AC rooms, 24x7 CCTV, 24-hour hot water.",
    images: ["/images/og-preview.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${notoSansKannada.variable} ${caveat.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <LodgingJsonLd />
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
        </LanguageProvider>
      </body>
    </html>
  );
}

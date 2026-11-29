"use client";

import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getWhatsAppUrl, site } from "@/lib/site";

export function Footer() {
  const { locale, t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/rooms", label: t.nav.rooms },
    { href: "/amenities", label: t.nav.amenities },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/location", label: t.nav.location },
    { href: "/reviews", label: t.nav.reviews },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[var(--color-border)] bg-[#0F4C5C] pb-24 text-white md:pb-8">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <p className="tabular-nums text-xs text-[#F7E3DA]">
            {site.rating.score} / 5 ({site.rating.googleReviews} Google,{" "}
            {site.rating.justdialRatings} Justdial)
          </p>
          <h2 className="font-heading text-lg font-medium text-white">
            {site.name}
          </h2>
          <p className="font-kannada text-sm leading-relaxed text-[#F7E3DA]">
            “{site.tagline.kn}”
          </p>
          <p
            className={`text-sm leading-relaxed text-white/80 ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.footer.about}
          </p>
        </div>

        <div>
          <h3
            className={`mb-4 font-heading text-sm font-medium text-[#F4A261] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.footer.quickLinks}
          </h3>
          <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`inline-block rounded py-0.5 text-white/85 transition-colors hover:text-[#F4A261] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3
            className={`mb-4 font-heading text-sm font-medium text-[#F4A261] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.footer.contactTitle}
          </h3>
          <div className="flex items-start gap-2.5 text-white/85">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-[#F4A261]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className={locale === "kn" ? "font-kannada" : ""}>
              {locale === "kn" ? site.address.formattedKn : site.address.formattedEn}
              <span className="tabular-nums mt-1 block text-xs text-white/70">
                Pincode: {site.address.pincode} · Plus Code: {site.address.plusCode}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone
              className="h-4 w-4 shrink-0 text-[#F4A261]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <a
              href={site.contact.primaryTelHref}
              className="tabular-nums font-medium text-white underline-offset-4 hover:underline"
            >
              {site.contact.primaryPhoneDisplay}
            </a>
            <span className="text-white/40">·</span>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#F7E3DA] underline-offset-4 hover:underline"
            >
              WhatsApp
            </a>
          </div>
          <div className="flex items-start gap-2.5 text-white/85">
            <Clock
              className="mt-1 h-4 w-4 shrink-0 text-[#F4A261]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className={locale === "kn" ? "font-kannada" : ""}>
              <strong className="font-medium text-white">
                {t.footer.visitingHoursLabel}
              </strong>{" "}
              {locale === "kn" ? site.hours.displayKn : site.hours.displayEn}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className={`tabular-nums ${locale === "kn" ? "font-kannada" : ""}`}>
            © {site.established}–2026 {t.footer.rights}
          </p>
          <p className={locale === "kn" ? "font-kannada" : ""}>
            {t.footer.parentNote}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getWhatsAppUrl, site } from "@/lib/site";

export function MobileActionBar() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      {/* Sticky mobile bottom action bar */}
      <div
        role="region"
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/95 px-3 py-2.5 shadow-[0_-4px_16px_rgba(31,41,51,0.06)] backdrop-blur-sm md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={site.contact.primaryTelHref}
            className={`btn-primary inline-flex h-10 items-center justify-center gap-1.5 px-3 text-xs ${locale === "kn" ? "font-kannada" : ""}`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{t.nav.callNow}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-secondary inline-flex h-10 items-center justify-center gap-1.5 px-3 text-xs ${locale === "kn" ? "font-kannada" : ""}`}
          >
            <MessageCircle
              className="h-4 w-4 text-[#128C7E]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{t.nav.whatsapp}</span>
          </a>

          <Link
            href="/contact"
            className={`btn-teal inline-flex h-10 items-center justify-center gap-1.5 px-3 text-xs ${locale === "kn" ? "font-kannada" : ""}`}
          >
            <CalendarCheck
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{t.nav.bookVisit}</span>
          </Link>
        </div>
      </div>

      {/* Quiet floating WhatsApp shortcut on tablet/desktop */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Shri Sarva Boys & Girls PG"
        className="fixed right-6 bottom-6 z-40 hidden h-11 items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-white px-4 text-sm font-medium text-[var(--color-text)] shadow-[var(--shadow-floating)] transition-colors hover:bg-[var(--color-surface-subtle)] md:inline-flex"
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[#16A34A]"
        />
        <MessageCircle
          className="h-4 w-4 text-[var(--color-primary)]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span className={locale === "kn" ? "font-kannada" : ""}>
          {t.nav.whatsapp}
        </span>
      </a>
    </>
  );
}

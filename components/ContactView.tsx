"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { site } from "@/lib/site";

export function ContactView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.nav.bookVisit}
        title={t.contact.pageTitle}
        subtitle={t.contact.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="card-surface space-y-5 p-6">
              <h2
                className={`font-heading text-xl font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.contact.directCardTitle}
              </h2>

              <div className="space-y-1">
                <p
                  className={`text-xs font-medium text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.contact.primaryPhoneLabel}
                </p>
                <a
                  href={site.contact.primaryTelHref}
                  className="tabular-nums inline-flex items-center gap-2 font-heading text-xl font-medium text-[var(--color-primary)] hover:underline"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{site.contact.primaryPhoneDisplay}</span>
                </a>
              </div>

              <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-xs font-medium text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {t.contact.secondaryPhoneLabel}
                  </p>
                  <span className="text-xs font-medium text-[var(--color-muted)]">
                    {t.badges.confirm}
                  </span>
                </div>
                <ul className="tabular-nums space-y-1 text-sm font-medium text-[var(--color-text)]">
                  {site.contact.secondaryNumbers.map((item) => (
                    <li key={item.number}>{item.display}</li>
                  ))}
                </ul>
                <p
                  className={`text-xs text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.contact.secondaryConfirmNote}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[var(--color-border)] pt-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)]">
                  <Clock
                    className="h-4 w-4 text-[var(--color-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className={locale === "kn" ? "font-kannada" : ""}>
                    {t.contact.hoursLabel}
                  </span>
                </div>
                <p
                  className={`text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? site.hours.displayKn : site.hours.displayEn}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[var(--color-border)] pt-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)]">
                  <MapPin
                    className="h-4 w-4 text-[var(--color-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className={locale === "kn" ? "font-kannada" : ""}>
                    {t.locationPage.addressCardTitle}
                  </span>
                </div>
                <p
                  className={`text-sm text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn"
                    ? site.address.formattedKn
                    : site.address.formattedEn}
                </p>
                <p className="tabular-nums text-xs font-medium text-[var(--color-primary)]">
                  Plus Code: {site.address.plusCode} · Pincode:{" "}
                  {site.address.pincode}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

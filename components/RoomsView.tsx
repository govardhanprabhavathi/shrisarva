"use client";

import Link from "next/link";
import { AlertCircle, Phone, Utensils } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { getWhatsAppUrl, site } from "@/lib/site";

export function RoomsView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.sections.roomsEyebrow}
        title={t.rooms.pageTitle}
        subtitle={t.rooms.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary tariff card */}
          <div className="card-surface flex flex-col justify-between border-t-2 border-t-[var(--color-accent)] p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  className={`font-heading text-xl font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn"
                    ? site.roomTiers[0].titleKn
                    : site.roomTiers[0].titleEn}
                </h2>
                <span className="text-xs font-medium text-[var(--color-muted)]">
                  {t.badges.confirm}
                </span>
              </div>

              <p
                className={`tabular-nums mt-2 font-heading text-3xl font-medium text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn"
                  ? site.roomTiers[0].priceLabelKn
                  : site.roomTiers[0].priceLabelEn}
              </p>

              <ul className="mt-5 grid gap-2.5 text-sm text-[var(--color-text-secondary)] sm:grid-cols-2">
                {(locale === "kn"
                  ? site.roomTiers[0].highlightsKn
                  : site.roomTiers[0].highlightsEn
                ).map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
              <p
                className={`text-xs text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn"
                  ? site.roomTiers[0].noteKn
                  : site.roomTiers[0].noteEn}
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={site.contact.primaryTelHref}
                  className="btn-secondary inline-flex h-10 items-center gap-1.5 px-4 text-sm"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.nav.callNow}</span>
                </a>
                <Link
                  href="/contact"
                  className={`btn-primary inline-flex h-10 items-center px-4 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.rooms.enquireBtn}
                </Link>
              </div>
            </div>
          </div>

          {/* House rules & sharing confirmation ledger */}
          <div className="card-surface flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <h2
                className={`font-heading text-lg font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.rooms.rulesSectionTitle}
              </h2>
              <p
                className={`mt-1 text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn"
                  ? site.roomTiers[1].titleKn
                  : site.roomTiers[1].titleEn}
              </p>

              <dl className="mt-4 divide-y divide-[var(--color-border)] text-sm">
                {[
                  {
                    label: t.rooms.rulesVisitorLabel,
                    value: site.rules.visitors,
                  },
                  {
                    label: t.rooms.rulesCurfewLabel,
                    value: site.rules.curfew,
                  },
                  {
                    label: t.rooms.rulesNoticeLabel,
                    value: site.rules.noticePeriod,
                  },
                  {
                    label: t.rooms.rulesDepositLabel,
                    value: site.rules.depositRefund,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt
                      className={`text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {row.label}
                    </dt>
                    <dd className="text-xs font-medium text-[var(--color-muted)]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-4 border-t border-[var(--color-border)] pt-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.contact.whatsappDirectBtn} →
              </a>
            </div>
          </div>
        </div>

        {/* Confirm + Food row */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-surface p-6">
            <div className="flex items-center gap-2.5">
              <AlertCircle
                className="h-[18px] w-[18px] shrink-0 text-[var(--color-primary)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2
                className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.rooms.confirmBannerTitle}
              </h2>
            </div>
            <p
              className={`mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {locale === "kn"
                ? site.rent.confirmNotesKn
                : site.rent.confirmNotesEn}
            </p>
          </div>

          <div className="card-surface p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Utensils
                  className="h-[18px] w-[18px] text-[var(--color-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2
                  className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.rooms.foodSectionTitle}
                </h2>
              </div>
              <span className="text-xs font-medium text-[var(--color-muted)]">
                {t.badges.todo}
              </span>
            </div>
            <p
              className={`mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {locale === "kn"
                ? site.food.reviewHighlightKn
                : site.food.reviewHighlightEn}
            </p>
            <p
              className={`tabular-nums mt-3 text-xs font-medium text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.rooms.todoCallNote}
            </p>
          </div>
        </div>

        <FaqAccordion items={site.faqs} />
      </section>
    </div>
  );
}

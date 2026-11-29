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
        {/* 3 Sharing tier cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {site.roomTiers.map((tier, idx) => (
            <div
              key={tier.id}
              className={`card-surface flex flex-col justify-between p-6 ${
                idx === 0 ? "border-t-2 border-t-[var(--color-accent)]" : ""
              }`}
            >
              <div>
                <h2
                  className={`font-heading text-lg font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? tier.titleKn : tier.titleEn}
                </h2>

                <p
                  className={`tabular-nums mt-2 font-heading text-2xl font-medium text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? tier.priceLabelKn : tier.priceLabelEn}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {(locale === "kn" ? tier.highlightsKn : tier.highlightsEn).map(
                    (item) => (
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
                    )
                  )}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-4 space-y-3">
                <p
                  className={`tabular-nums text-xs font-medium text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? tier.noteKn : tier.noteEn}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/contact"
                    className={`btn-primary inline-flex h-9 items-center px-4 text-xs sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {t.rooms.enquireBtn}
                  </Link>
                  <a
                    href={site.contact.primaryTelHref}
                    className="btn-secondary inline-flex h-9 items-center gap-1.5 px-3 text-xs sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{t.nav.callNow}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* House rules & Food/mess row */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-surface p-6 lg:col-span-6">
            <h2
              className={`font-heading text-lg font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.rooms.rulesSectionTitle}
            </h2>
            <dl className="mt-4 divide-y divide-[var(--color-border)] text-sm">
              {[
                {
                  label: t.rooms.rulesCurfewLabel,
                  value:
                    locale === "kn" ? site.rules.curfewKn : site.rules.curfewEn,
                },
                {
                  label: t.rooms.rulesVisitorLabel,
                  value:
                    locale === "kn"
                      ? site.rules.visitorsKn
                      : site.rules.visitorsEn,
                },
                {
                  label: t.rooms.rulesNoticeLabel,
                  value:
                    locale === "kn"
                      ? site.rules.noticePeriodKn
                      : site.rules.noticePeriodEn,
                },
                {
                  label: t.rooms.rulesDepositLabel,
                  value:
                    locale === "kn"
                      ? site.rules.depositKn
                      : site.rules.depositEn,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-4 py-2.5"
                >
                  <dt
                    className={`shrink-0 text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {row.label}
                  </dt>
                  <dd
                    className={`text-right text-xs font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6 lg:col-span-6">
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
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl("Hi, please share the weekly food menu and bed availability for Shri Sarva Boys & Girls PG.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.contact.whatsappDirectBtn} →
                </a>
              </div>
            </div>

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
          </div>
        </div>

        <FaqAccordion items={site.faqs} />
      </section>
    </div>
  );
}

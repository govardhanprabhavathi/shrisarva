"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Cctv,
  Flame,
  MapPin,
  Navigation,
  Phone,
  Snowflake,
  Star,
} from "lucide-react";
import { AmenityIcon } from "@/components/AmenityIcon";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { site } from "@/lib/site";

export function HomeView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      {/* 1. HERO: Full-bleed real building photo scaled across all devices */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden border-b border-[var(--color-border)] bg-[#0B2B34] sm:min-h-[540px] lg:min-h-[600px]">
        <Image
          src="/images/heroimg.jpeg"
          alt="Shri Sarva Boys & Girls PG building exterior with terracotta panels and glass facade opposite Tumkur University"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Directional dark-teal scrim for crisp WCAG AA contrast while keeping building visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#09242C]/80 via-[#0B2B34]/72 to-[#09242C]/82 md:bg-gradient-to-r md:from-[#09242C]/88 md:via-[#0F4C5C]/70 md:to-[#09242C]/28"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <div className="max-w-xl space-y-4">
            <h1
              className={`font-heading text-5xl leading-[1.04] font-bold tracking-[-0.03em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-[68px] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {locale === "kn" ? "ಶ್ರೀ ಸರ್ವ" : site.shortName}
            </h1>

            <p
              className={`max-w-lg text-sm leading-relaxed text-[#F7F2EA] drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {locale === "kn" ? site.heroHeadline.kn : site.heroHeadline.en}
            </p>

            {/* Primary + secondary action */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={site.contact.primaryTelHref}
                className={`btn-primary tabular-nums inline-flex h-11 items-center gap-2 px-5 text-sm shadow-[0_4px_14px_rgba(0,0,0,0.22)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.hero.ctaCall}</span>
              </a>

              <Link
                href="/contact"
                className={`inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/40 bg-white/15 px-5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/25 sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
              >
                <span>{t.hero.ctaVisit}</span>
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <p className="tabular-nums pt-1 text-xs text-white/85">
              <span className={locale === "kn" ? "font-kannada" : ""}>
                {locale === "kn" ? site.typeKn : site.typeEn} · {site.rating.score} / 5 ({site.rating.totalCount})
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP: Quiet hairline ledger */}
      <section
        aria-label="Key trust highlights"
        className="border-b border-[var(--color-border)] bg-white"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[var(--color-border)] sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {[
            {
              icon: (
                <Star
                  className="h-4 w-4 fill-[#F4A261] text-[#F4A261]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ),
              title: t.trustStrip.ratingTitle,
              sub: t.trustStrip.ratingSub,
            },
            {
              icon: (
                <Cctv
                  className="h-4 w-4 text-[var(--color-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ),
              title: t.trustStrip.cctvTitle,
              sub: t.trustStrip.cctvSub,
            },
            {
              icon: (
                <Snowflake
                  className="h-4 w-4 text-[var(--color-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ),
              title: t.trustStrip.acTitle,
              sub: t.trustStrip.acSub,
            },
            {
              icon: (
                <Flame
                  className="h-4 w-4 text-[var(--color-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ),
              title: t.trustStrip.waterTitle,
              sub: t.trustStrip.waterSub,
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 px-4 py-5 sm:px-6">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
                {item.icon}
              </span>
              <div className="min-w-0">
                <p
                  className={`tabular-nums font-heading text-sm font-medium text-[var(--color-text)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {item.title}
                </p>
                <p
                  className={`text-xs text-[var(--color-muted)] sm:text-[13px] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. AMENITIES GRID */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2">
              <p
                className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.amenitiesEyebrow}
              </p>
              <h2
                className={`font-heading text-2xl font-medium tracking-[-0.015em] sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.amenitiesTitle}
              </h2>
              <p
                className={`text-sm text-[var(--color-muted)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.amenitiesSubtitle}
              </p>
            </div>
            <Link
              href="/amenities"
              className={`inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
            >
              <span>{t.sections.amenitiesCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {site.amenities.map((amenity) => (
              <div key={amenity.id} className="card-surface p-5">
                <div className="flex items-center gap-2.5">
                  <AmenityIcon
                    name={amenity.icon}
                    className="h-[18px] w-[18px] shrink-0 text-[var(--color-primary)]"
                  />
                  <h3
                    className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {locale === "kn" ? amenity.titleKn : amenity.titleEn}
                  </h3>
                </div>
                <p
                  className={`mt-2 text-sm leading-relaxed text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? amenity.descKn : amenity.descEn}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. ROOMS & RENT: Asymmetric tariff + confirmation ledger */}
      <section className="border-y border-[var(--color-border)] bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2">
                <p
                  className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.roomsEyebrow}
                </p>
                <h2
                  className={`font-heading text-2xl font-medium tracking-[-0.015em] sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.roomsTitle}
                </h2>
                <p
                  className={`text-sm text-[var(--color-muted)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.roomsSubtitle}
                </p>
              </div>
              <Link
                href="/rooms"
                className={`inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
              >
                <span>{t.sections.roomsCta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Sharing & rent tiers card (7 cols) */}
              <div className="card-surface flex flex-col justify-between border-t-2 border-t-[var(--color-accent)] p-6 lg:col-span-7">
                <div>
                  <h3
                    className={`font-heading text-lg font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {locale === "kn"
                      ? "ಶೇರಿಂಗ್ ಆಯ್ಕೆಗಳು ಮತ್ತು ತಿಂಗಳ ಬಾಡಿಗೆ"
                      : "Sharing options & monthly rent"}
                  </h3>

                  <dl className="mt-4 divide-y divide-[var(--color-border)]">
                    {site.roomTiers.map((tier) => (
                      <div
                        key={tier.id}
                        className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                      >
                        <dt
                          className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                        >
                          {locale === "kn" ? tier.titleKn : tier.titleEn}
                        </dt>
                        <dd
                          className={`tabular-nums font-heading text-lg font-medium text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
                        >
                          {locale === "kn" ? tier.priceLabelKn : tier.priceLabelEn}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p
                    className={`mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {locale === "kn"
                      ? site.food.reviewHighlightKn
                      : site.food.reviewHighlightEn}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <p
                    className={`tabular-nums text-xs font-medium text-[var(--color-text)] sm:text-[13px] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {locale === "kn" ? site.rules.depositKn : site.rules.depositEn}
                  </p>
                  <Link
                    href="/contact"
                    className={`btn-primary inline-flex h-10 items-center px-4 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {t.rooms.enquireBtn}
                  </Link>
                </div>
              </div>

              {/* Entry & house rules ledger (5 cols) */}
              <div className="card-surface flex flex-col justify-between bg-[var(--color-bg)]/55 p-6 lg:col-span-5">
                <div>
                  <h3
                    className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {t.rooms.rulesSectionTitle}
                  </h3>
                  <p
                    className={`mt-1 text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {locale === "kn"
                      ? site.hours.displayKn
                      : site.hours.displayEn}
                  </p>

                  <dl className="mt-4 divide-y divide-[var(--color-border)] text-sm">
                    {[
                      {
                        label: t.rooms.rulesCurfewLabel,
                        value:
                          locale === "kn"
                            ? site.rules.curfewKn
                            : site.rules.curfewEn,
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

                <div className="mt-4 pt-2">
                  <a
                    href={site.contact.primaryTelHref}
                    className={`tabular-nums text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {t.rooms.todoCallNote}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2">
              <p
                className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.galleryEyebrow}
              </p>
              <h2
                className={`font-heading text-2xl font-medium tracking-[-0.015em] sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.galleryTitle}
              </h2>
              <p
                className={`text-sm text-[var(--color-muted)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.gallerySubtitle}
              </p>
            </div>
            <Link
              href="/gallery"
              className={`inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
            >
              <span>{t.sections.galleryCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <GalleryLightbox photos={site.gallery} />
        </Reveal>
      </section>

      {/* 6. REVIEWS CAROUSEL */}
      <section className="border-y border-[var(--color-border)] bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2">
                <p
                  className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.reviewsEyebrow}
                </p>
                <h2
                  className={`font-heading text-2xl font-medium tracking-[-0.015em] sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.reviewsTitle}
                </h2>
                <p
                  className={`text-sm text-[var(--color-muted)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.reviewsSubtitle}
                </p>
              </div>
              <Link
                href="/reviews"
                className={`inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline ${locale === "kn" ? "font-kannada" : ""}`}
              >
                <span>{t.sections.reviewsAllPageLink}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <ReviewsCarousel />
          </Reveal>
        </div>
      </section>

      {/* 7. LOCATION MAP */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <Reveal>
          <div className="mb-8 max-w-2xl space-y-2">
            <p
              className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.sections.locationEyebrow}
            </p>
            <h2
              className={`font-heading text-2xl font-medium tracking-[-0.015em] sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.sections.locationTitle}
            </h2>
            <p
              className={`text-sm text-[var(--color-muted)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.sections.locationSubtitle}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="card-surface overflow-hidden p-2 lg:col-span-7">
              <iframe
                title="Shri Sarva Boys & Girls PG Location Map — Opposite Tumkur University"
                src={site.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full rounded-[8px] border-0 sm:h-96"
              />
            </div>

            <div className="card-surface flex flex-col justify-between p-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading text-base font-medium text-[var(--color-text)]">
                      {site.name}
                    </p>
                    <p
                      className={`mt-1 text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {locale === "kn"
                        ? site.address.formattedKn
                        : site.address.formattedEn}
                    </p>
                    <p className="tabular-nums mt-2 text-xs font-medium text-[var(--color-primary)]">
                      {t.sections.plusCodeLabel}: {site.address.plusCode} · Pincode:{" "}
                      {site.address.pincode}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--color-border)] pt-4 space-y-3">
                  <div>
                    <p
                      className={`text-xs font-medium text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {t.sections.distancesConfirmedTitle}
                    </p>
                    <p
                      className={`mt-1 text-sm text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {locale === "kn"
                        ? site.distances.confirmed[0].placeKn
                        : site.distances.confirmed[0].placeEn}{" "}
                      —{" "}
                      {locale === "kn"
                        ? site.distances.confirmed[0].distanceKn
                        : site.distances.confirmed[0].distanceEn}
                    </p>
                  </div>

                  <div>
                    <p
                      className={`text-xs font-medium text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {t.sections.distancesTodoTitle}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {t.sections.distancesTodoHint}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={site.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-teal inline-flex h-10 items-center gap-2 px-4 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  <Navigation
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{t.sections.directionsBtn}</span>
                </a>
                <Link
                  href="/location"
                  className={`btn-secondary inline-flex h-10 items-center gap-1.5 px-4 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  <span>{t.nav.location}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[var(--color-muted)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="border-t border-[var(--color-border)] bg-white py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <div className="mb-8 space-y-2">
              <p
                className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.faqEyebrow}
              </p>
              <h2
                className={`font-heading text-2xl font-medium tracking-[-0.015em] sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.faqTitle}
              </h2>
              <p
                className={`max-w-2xl text-sm text-[var(--color-muted)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.faqSubtitle}
              </p>
            </div>

            <FaqAccordion items={site.faqs} />
          </Reveal>
        </div>
      </section>

      {/* 9. FINAL CTA: Solid deep teal, zero blobs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <Reveal>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[#0F4C5C] px-6 py-10 text-white sm:px-10 md:py-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl space-y-2">
                <h2
                  className={`font-heading text-2xl font-medium tracking-[-0.015em] text-white sm:text-3xl ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.finalCtaTitle}
                </h2>
                <p
                  className={`text-sm text-white/85 sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.sections.finalCtaSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={site.contact.primaryTelHref}
                  className={`btn-primary tabular-nums inline-flex h-11 items-center gap-2 px-5 text-sm sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.hero.ctaCall}</span>
                </a>
                <Link
                  href="/contact"
                  className={`inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/30 bg-white/10 px-5 text-sm font-medium text-white transition-colors hover:bg-white/20 sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  <span>{t.hero.ctaVisit}</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

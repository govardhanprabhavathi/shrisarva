"use client";

import Link from "next/link";
import { Info, ShieldCheck, Utensils } from "lucide-react";
import { AmenityIcon } from "@/components/AmenityIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { site } from "@/lib/site";

export function AmenitiesView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.sections.amenitiesEyebrow}
        title={t.amenitiesPage.pageTitle}
        subtitle={t.amenitiesPage.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
        <div className="card-surface border-t-2 border-t-[var(--color-primary)] p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3 max-w-2xl">
              <ShieldCheck
                className="mt-1 h-[18px] w-[18px] shrink-0 text-[var(--color-primary)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h2
                  className={`font-heading text-xl font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.amenitiesPage.safetyFocusTitle}
                </h2>
                <p
                  className={`text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.amenitiesPage.safetyFocusBody}
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className={`btn-primary inline-flex h-11 shrink-0 items-center px-5 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.nav.bookVisit}
            </Link>
          </div>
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

        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-surface p-6">
            <div className="flex items-center gap-2.5">
              <Utensils
                className="h-[18px] w-[18px] text-[var(--color-primary)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2
                className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.amenitiesPage.foodBannerTitle}
              </h2>
            </div>
            <p
              className={`mt-2.5 text-sm leading-relaxed text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.amenitiesPage.foodBannerBody}
            </p>
          </div>

          <div className="card-surface p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Info
                  className="h-[18px] w-[18px] text-[var(--color-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2 className="font-heading text-base font-medium text-[var(--color-text)]">
                  Poster note
                </h2>
              </div>
              <span className="text-xs font-medium text-[var(--color-muted)]">
                {t.badges.todo}
              </span>
            </div>
            <p
              className={`mt-2.5 text-sm leading-relaxed text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {locale === "kn"
                ? site.posterCroppedNote.kn
                : site.posterCroppedNote.en}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

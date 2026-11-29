"use client";

import { Info } from "lucide-react";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { site } from "@/lib/site";

export function GalleryView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.sections.galleryEyebrow}
        title={t.galleryPage.pageTitle}
        subtitle={t.galleryPage.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <div className="card-surface flex items-start gap-3 p-4 sm:p-5">
          <Info
            className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-primary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p
            className={`text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.galleryPage.placeholderNotice}
          </p>
        </div>

        <GalleryLightbox photos={site.gallery} showFilters />
      </section>
    </div>
  );
}

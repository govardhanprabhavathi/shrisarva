"use client";

import { GalleryLightbox } from "@/components/GalleryLightbox";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { site } from "@/lib/site";

export function GalleryView() {
  const { t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.sections.galleryEyebrow}
        title={t.galleryPage.pageTitle}
        subtitle={t.galleryPage.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <GalleryLightbox photos={site.gallery} showFilters />
      </section>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import type { GalleryPhoto } from "@/lib/site";

export function GalleryLightbox({
  photos,
  showFilters = false,
}: {
  photos: GalleryPhoto[];
  showFilters?: boolean;
}) {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "exterior" | "rooms" | "common">(
    "all"
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === "all"
      ? photos
      : photos.filter((photo) => photo.category === filter);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, showPrev, showNext]);

  const activePhoto =
    activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mb-6 flex flex-wrap gap-2"
        >
          {(
            [
              { id: "all", label: t.galleryPage.filterAll },
              { id: "exterior", label: t.galleryPage.filterExterior },
              { id: "rooms", label: t.galleryPage.filterRooms },
              { id: "common", label: t.galleryPage.filterCommon },
            ] as const
          ).map((tab) => {
            const selected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(tab.id);
                  setActiveIndex(null);
                }}
                className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                  selected
                    ? "bg-[var(--color-primary)] text-white"
                    : "border border-[var(--color-border-strong)] bg-white text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                } ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visiblePhotos.map((photo, idx) => (
          <figure key={photo.id} className="card-surface card-surface-hover p-2">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${t.galleryPage.openLightbox}: ${
                locale === "kn" ? photo.titleKn : photo.titleEn
              }`}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-[var(--color-surface-subtle)] text-left"
            >
              <Image
                src={photo.src}
                alt={locale === "kn" ? photo.altKn : photo.altEn}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] bg-white/95 text-[var(--color-text)] opacity-90 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </button>
            <figcaption className="p-3">
              <div className="flex items-start justify-between gap-2">
                <h3
                  className={`font-heading text-sm font-medium text-[var(--color-text)] sm:text-base ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? photo.titleKn : photo.titleEn}
                </h3>
                {photo.isPlaceholder && (
                  <span className="shrink-0 text-[11px] font-medium text-[var(--color-muted)]">
                    {t.badges.placeholder}
                  </span>
                )}
              </div>
              <p
                className={`mt-1 text-xs leading-relaxed text-[var(--color-muted)] sm:text-[13px] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn" ? photo.captionKn : photo.captionEn}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={locale === "kn" ? activePhoto.titleKn : activePhoto.titleEn}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141A1E]/80 p-4 backdrop-blur-xs"
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-floating)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3 sm:px-6">
              <div>
                <p
                  className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? activePhoto.titleKn : activePhoto.titleEn}
                </p>
                <p className="tabular-nums text-xs text-[var(--color-muted)]">
                  {(activeIndex ?? 0) + 1} / {visiblePhotos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={t.galleryPage.closeLightbox}
                className="btn-secondary inline-flex h-9 w-9 items-center justify-center"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[var(--color-bg)]">
              <Image
                src={activePhoto.src}
                alt={locale === "kn" ? activePhoto.altKn : activePhoto.altEn}
                width={activePhoto.width}
                height={activePhoto.height}
                className="max-h-[70vh] w-full object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={t.galleryPage.prevPhoto}
                    className="btn-secondary absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center"
                  >
                    <ChevronLeft
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t.galleryPage.nextPhoto}
                    className="btn-secondary absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center"
                  >
                    <ChevronRight
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[var(--color-border)] bg-white px-4 py-3 sm:px-6">
              <p
                className={`text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn" ? activePhoto.captionKn : activePhoto.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

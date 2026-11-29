"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/lib/site";

export function ReviewsCarousel({ showAll = false }: { showAll?: boolean }) {
  const { locale, t } = useLanguage();
  const [startIdx, setStartIdx] = useState(0);

  const visibleReviews = showAll
    ? site.reviews
    : [0, 1, 2].map(
        (offset) => site.reviews[(startIdx + offset) % site.reviews.length]
      );

  const prev = () => {
    setStartIdx(
      (current) => (current - 1 + site.reviews.length) % site.reviews.length
    );
  };

  const next = () => {
    setStartIdx((current) => (current + 1) % site.reviews.length);
  };

  return (
    <div className="space-y-6">
      {/* Inline editorial summary instead of pill tag soup */}
      <p
        className={`text-sm text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
      >
        <span className="font-medium text-[var(--color-primary)]">
          {t.sections.reviewsThemeLabel}
        </span>{" "}
        {site.reviewThemes
          .map((theme) => (locale === "kn" ? theme.labelKn : theme.labelEn))
          .join(" · ")}
      </p>

      {/* Review cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="card-surface flex flex-col justify-between p-6"
          >
            <div>
              <div
                className="mb-3 flex items-center gap-1"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#F4A261] text-[#F4A261]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="text-[15px] leading-relaxed text-[var(--color-text)]">
                “{review.quote}”
              </p>
            </div>

            <footer className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-xs">
              <span className="font-medium text-[var(--color-primary)]">
                {review.author}
              </span>
              <span className="text-[var(--color-muted)]">{review.source}</span>
            </footer>
          </article>
        ))}
      </div>

      {/* Controls & Google link */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {!showAll ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous reviews"
              className="btn-secondary inline-flex h-9 w-9 items-center justify-center"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next reviews"
              className="btn-secondary inline-flex h-9 w-9 items-center justify-center"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <span className="tabular-nums ml-2 text-xs text-[var(--color-muted)]">
              {startIdx + 1} / {site.reviews.length}
            </span>
          </div>
        ) : (
          <div />
        )}

        <a
          href={site.rating.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-secondary inline-flex h-9 items-center gap-1.5 px-4 text-sm text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
        >
          <span>{t.sections.reviewsGoogleLink}</span>
          <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

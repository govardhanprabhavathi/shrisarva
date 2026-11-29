"use client";

import { Star } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { site } from "@/lib/site";

export function ReviewsView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.sections.reviewsEyebrow}
        title={t.reviewsPage.pageTitle}
        subtitle={t.reviewsPage.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card-surface flex items-center justify-between p-6">
            <div>
              <p
                className={`text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.reviewsPage.googleRatingLabel}
              </p>
              <p className="tabular-nums mt-1 font-heading text-3xl font-medium text-[var(--color-primary)]">
                {site.rating.score} / 5
              </p>
            </div>
            <div className="text-right">
              <div className="flex justify-end gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#F4A261] text-[#F4A261]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="tabular-nums mt-1 text-xs text-[var(--color-muted)]">
                {site.rating.googleReviews} reviews
              </p>
            </div>
          </div>

          <div className="card-surface flex items-center justify-between p-6">
            <div>
              <p
                className={`text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.reviewsPage.justdialRatingLabel}
              </p>
              <p className="tabular-nums mt-1 font-heading text-3xl font-medium text-[var(--color-primary)]">
                {site.rating.score} / 5
              </p>
            </div>
            <div className="text-right">
              <div className="flex justify-end gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#F4A261] text-[#F4A261]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="tabular-nums mt-1 text-xs text-[var(--color-muted)]">
                {site.rating.justdialRatings} ratings
              </p>
            </div>
          </div>
        </div>

        <p
          className={`text-xs text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {t.reviewsPage.ratingNote}
        </p>

        <ReviewsCarousel showAll />
      </section>
    </div>
  );
}

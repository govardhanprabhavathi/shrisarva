"use client";

import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PageBanner } from "@/components/PageBanner";
import { site } from "@/lib/site";

export function LocationView() {
  const { locale, t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.sections.locationEyebrow}
        title={t.locationPage.pageTitle}
        subtitle={t.locationPage.pageSubtitle}
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-surface overflow-hidden p-2 lg:col-span-7">
            <iframe
              title="Shri Sarva Ladies PG Map — 84P9+87 Tumkur"
              src={site.address.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-96 w-full rounded-[8px] border-0 lg:h-full lg:min-h-[420px]"
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="card-surface space-y-3 p-6">
              <div className="flex items-center gap-2.5">
                <MapPin
                  className="h-[18px] w-[18px] text-[var(--color-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2
                  className={`font-heading text-lg font-medium ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {t.locationPage.addressCardTitle}
                </h2>
              </div>
              <p
                className={`text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn"
                  ? site.address.formattedKn
                  : site.address.formattedEn}
              </p>
              <p className="tabular-nums text-xs font-medium text-[var(--color-primary)]">
                {t.sections.plusCodeLabel}: {site.address.plusCode}
              </p>
              <p
                className={`border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.locationPage.pincodeNote}
              </p>
              <div className="pt-1">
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
              </div>
            </div>

            <div className="card-surface space-y-3 p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="h-[18px] w-[18px] text-[var(--color-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h2
                    className={`font-heading text-lg font-medium ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {t.locationPage.hoursCardTitle}
                  </h2>
                </div>
                <span className="text-xs font-medium text-[var(--color-muted)]">
                  {t.badges.confirm}
                </span>
              </div>
              <p
                className={`text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn" ? site.hours.displayKn : site.hours.displayEn}
              </p>
              <p
                className={`text-xs leading-relaxed text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.locationPage.hoursConflictNote}
              </p>
              <a
                href={site.contact.primaryTelHref}
                className="btn-primary tabular-nums inline-flex h-10 items-center gap-2 px-4 text-sm"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{site.contact.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2
                className={`font-heading text-base font-medium text-[var(--color-primary)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.distancesConfirmedTitle}
              </h2>
              <p
                className={`mt-2 text-sm text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn"
                  ? `${site.distances.confirmed[0].placeKn}: ${site.distances.confirmed[0].distanceKn}`
                  : `${site.distances.confirmed[0].placeEn}: ${site.distances.confirmed[0].distanceEn}`}
              </p>
            </div>
            <div>
              <h2
                className={`font-heading text-base font-medium text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {t.sections.distancesTodoTitle}
              </h2>
              <dl className="mt-2 divide-y divide-[var(--color-border)] text-sm">
                {site.distances.todoPlaces.map((place) => (
                  <div
                    key={place.placeEn}
                    className="flex items-center justify-between gap-4 py-1.5"
                  >
                    <dt
                      className={`text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
                    >
                      {locale === "kn" ? place.placeKn : place.placeEn}
                    </dt>
                    <dd className="text-xs font-medium text-[var(--color-muted)]">
                      {place.status}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

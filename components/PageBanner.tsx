"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function PageBanner({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const { locale } = useLanguage();

  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p
          className={`text-xs font-medium text-[var(--color-primary)] sm:text-sm ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {eyebrow}
        </p>
        <h1
          className={`mt-2 font-heading text-3xl font-medium tracking-[-0.015em] text-[var(--color-text)] sm:text-4xl ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {title}
        </h1>
        <p
          className={`mt-3 max-w-2xl text-base text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}

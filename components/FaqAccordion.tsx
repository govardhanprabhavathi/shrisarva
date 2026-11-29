"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import type { FaqItem } from "@/lib/site";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const { locale, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="card-surface divide-y divide-[var(--color-border)] overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--color-bg)]/50 sm:px-6"
              >
                <span
                  className={`font-heading text-base font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
                >
                  {locale === "kn" ? item.questionKn : item.questionEn}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform duration-150 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${item.id}`}
              hidden={!isOpen}
              className="border-t border-[var(--color-border)] bg-[var(--color-bg)]/50 px-5 py-4 sm:px-6"
            >
              <p
                className={`text-sm leading-relaxed text-[var(--color-text-secondary)] ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {locale === "kn" ? item.answerKn : item.answerEn}
              </p>
              {item.status !== "CONFIRMED" && (
                <p className="mt-2 text-xs text-[var(--color-muted)]">
                  {item.status === "CONFIRM" ? t.badges.confirm : t.badges.todo}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

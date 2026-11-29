"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Globe, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/rooms", label: t.nav.rooms },
    { href: "/amenities", label: t.nav.amenities },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/location", label: t.nav.location },
    { href: "/reviews", label: t.nav.reviews },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[#FBF8F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 transition-opacity hover:opacity-85"
        >
          {/* Flat architectural gable mark in primary teal */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="26"
              height="26"
              rx="7"
              stroke="#0F4C5C"
              strokeWidth="1.5"
              fill="#FFFFFF"
            />
            <path
              d="M7 13.5L14 8L21 13.5V20.5H7V13.5Z"
              stroke="#0F4C5C"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="14"
              y1="14"
              x2="14"
              y2="20.5"
              stroke="#C46D45"
              strokeWidth="1.5"
            />
          </svg>
          <span className="flex flex-col leading-tight whitespace-nowrap">
            <span className="font-heading text-sm font-semibold text-[var(--color-text)] sm:text-base">
              {site.name}
            </span>
            <span
              className={`hidden text-[11px] text-[var(--color-muted)] xl:block ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {locale === "kn" ? site.typeKn : site.typeEn}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] transition-colors xl:px-3 xl:text-sm ${
                  active
                    ? "bg-[var(--color-surface-subtle)] font-medium text-[var(--color-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-subtle)]/70 hover:text-[var(--color-text)]"
                } ${locale === "kn" ? "font-kannada" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={`Switch language to ${locale === "en" ? "Kannada" : "English"}`}
            className="btn-secondary inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap px-3 text-xs sm:text-sm"
          >
            <Globe
              className="h-4 w-4 text-[var(--color-muted)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className={locale === "en" ? "font-kannada" : ""}>
              {t.nav.langSwitchLabel}
            </span>
          </button>

          <a
            href={site.contact.primaryTelHref}
            className="btn-primary tabular-nums hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap px-3.5 text-sm sm:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{site.contact.primaryPhoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="btn-secondary inline-flex h-9 w-9 items-center justify-center lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-border)] bg-white px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      active
                        ? "bg-[var(--color-surface-subtle)] font-medium text-[var(--color-primary)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-bg)]"
                    } ${locale === "kn" ? "font-kannada" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

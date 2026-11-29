"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getWhatsAppUrl } from "@/lib/site";

interface EnquiryResponse {
  ok: boolean;
  whatsappUrl?: string;
  error?: string;
}

export function EnquiryForm() {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sharingType, setSharingType] = useState("ask");
  const [moveInDate, setMoveInDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<
    string | null
  >(null);

  const buildWhatsappPrefill = () => {
    const lines = [
      "Hi, I'm interested in a room at Shri Sarva Boys & Girls PG.",
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      sharingType ? `Sharing preference: ${sharingType}` : null,
      moveInDate ? `Expected move-in: ${moveInDate}` : null,
      message ? `Notes: ${message}` : null,
    ].filter(Boolean);
    return getWhatsAppUrl(lines.join("\n"));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanedPhone = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setErrorMsg(
        locale === "kn"
          ? "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ"
          : "Please enter your name (at least 2 characters)"
      );
      return;
    }
    if (cleanedPhone.length < 10 || cleanedPhone.length > 13) {
      setErrorMsg(
        locale === "kn"
          ? "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ"
          : "Please enter a valid 10-digit mobile number"
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanedPhone,
          sharingType,
          moveInDate,
          message: message.trim(),
          website,
        }),
      });
      const data = (await res.json()) as EnquiryResponse;
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || t.contact.errorFallback);
      } else {
        setSubmittedWhatsappUrl(data.whatsappUrl || buildWhatsappPrefill());
      }
    } catch {
      setErrorMsg(t.contact.errorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedWhatsappUrl) {
    return (
      <div className="card-surface p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div className="space-y-4">
            <h2
              className={`font-heading text-xl font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.contact.successTitle}
            </h2>
            <p
              className={`text-sm leading-relaxed text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
            >
              {t.contact.successBody}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={submittedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-primary inline-flex h-10 items-center gap-2 px-5 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
              >
                <MessageCircle
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t.contact.sendViaWhatsappBtn}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedWhatsappUrl(null);
                  setName("");
                  setPhone("");
                  setMessage("");
                }}
                className="btn-secondary h-10 px-4 text-sm"
              >
                {locale === "kn" ? "ಹೊಸ ವಿಚಾರಣೆ" : "Send another enquiry"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-surface space-y-5 p-6 sm:p-8"
    >
      <div>
        <h2
          className={`font-heading text-xl font-medium text-[var(--color-text)] sm:text-2xl ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {t.contact.formTitle}
        </h2>
        <p
          className={`mt-1 text-sm text-[var(--color-muted)] ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {t.contact.formSubtitle}
        </p>
      </div>

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className={`mb-1.5 block text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.contact.nameLabel} *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.namePlaceholder}
            className="h-11 w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-bg)]/50 px-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className={`mb-1.5 block text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.contact.phoneLabel} *
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.contact.phonePlaceholder}
            className="tabular-nums h-11 w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-bg)]/50 px-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-sharing"
            className={`mb-1.5 block text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.contact.sharingLabel}
          </label>
          <select
            id="enquiry-sharing"
            name="sharingType"
            value={sharingType}
            onChange={(e) => setSharingType(e.target.value)}
            className="h-11 w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-bg)]/50 px-3.5 text-sm text-[var(--color-text)]"
          >
            <option value="ask">{t.contact.sharingOptions.ask}</option>
            <option value="single">{t.contact.sharingOptions.single}</option>
            <option value="double">{t.contact.sharingOptions.double}</option>
            <option value="triple">{t.contact.sharingOptions.triple}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-movein"
            className={`mb-1.5 block text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
          >
            {t.contact.moveInLabel}
          </label>
          <input
            id="enquiry-movein"
            name="moveInDate"
            type="date"
            value={moveInDate}
            onChange={(e) => setMoveInDate(e.target.value)}
            className="tabular-nums h-11 w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-bg)]/50 px-3.5 text-sm text-[var(--color-text)]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className={`mb-1.5 block text-sm font-medium text-[var(--color-text)] ${locale === "kn" ? "font-kannada" : ""}`}
        >
          {t.contact.messageLabel}
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.contact.messagePlaceholder}
          className="w-full rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-bg)]/50 p-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75"
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="rounded-[10px] border border-[#DC2626]/30 bg-[#DC2626]/5 px-4 py-2.5 text-sm font-medium text-[#DC2626]"
        >
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className={`btn-primary inline-flex h-11 items-center gap-2 px-5 text-sm disabled:opacity-60 ${locale === "kn" ? "font-kannada" : ""}`}
        >
          <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>
            {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
          </span>
        </button>

        <a
          href={buildWhatsappPrefill()}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-secondary inline-flex h-11 items-center gap-2 px-5 text-sm ${locale === "kn" ? "font-kannada" : ""}`}
        >
          <MessageCircle
            className="h-4 w-4 text-[var(--color-primary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{t.contact.whatsappDirectBtn}</span>
        </a>
      </div>
    </form>
  );
}

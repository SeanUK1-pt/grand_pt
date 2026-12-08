"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  CONSENT_EVENT,
  acceptConsent,
  classifyLink,
  declineConsent,
  getConsent,
  loadAnalytics,
  track,
} from "@/lib/analytics";

// The privacy policy lives on algarveboatsales.com for now (this site has no
// policy page of its own yet).
const PRIVACY_URL = { en: "https://algarveboatsales.com/privacy-policy", pt: "https://algarveboatsales.com/pt/privacy-policy" };

/**
 * Cookie banner + the document-level click listener for link events.
 * Mounted once in the root layout. Renders nothing until it has read the stored
 * choice, so server and first client render match.
 */
export default function Analytics() {
  const t = useTranslations("consent");
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // A returning visitor who accepted gets the tag straight away; anyone else
    // (no choice yet, or declined) loads nothing.
    const stored = getConsent();
    if (stored === "granted") loadAnalytics();
    // Deferred a tick: the stored choice is only readable in the browser, and
    // this keeps the first client render identical to the server's.
    const showTimer = stored === null ? window.setTimeout(() => setOpen(true), 0) : undefined;

    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);

    // One delegated listener (capture phase) for tel:, mailto:, WhatsApp and
    // algarveboatsales.com links, so no individual link needs editing.
    const onClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const a = target.closest("a[href]");
      if (!a || a.hasAttribute("data-no-track")) return;
      const hit = classifyLink(a.getAttribute("href") ?? "", window.location.href);
      if (hit) track(hit.name, hit.params);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      window.clearTimeout(showTimer);
      window.removeEventListener(CONSENT_EVENT, reopen);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={t("label")}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-lg border border-ink-line bg-ink p-5 text-ink-text shadow-lg"
    >
      <p className="text-body-sm leading-relaxed">
        {t("message")}{" "}
        <a
          href={locale === "pt" ? PRIVACY_URL.pt : PRIVACY_URL.en}
          target="_blank"
          rel="noopener noreferrer"
          data-no-track
          className="underline hover:text-ink-text-muted"
        >
          {t("privacy")}
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => {
            acceptConsent();
            setOpen(false);
          }}
          className="rounded-md bg-brand px-5 py-2 text-body-sm font-semibold text-brand-contrast transition-opacity hover:opacity-90"
        >
          {t("accept")}
        </button>
        <button
          type="button"
          onClick={() => {
            declineConsent();
            setOpen(false);
          }}
          className="rounded-md border border-ink-line px-5 py-2 text-body-sm font-semibold text-ink-text transition-colors hover:bg-ink-line/30"
        >
          {t("decline")}
        </button>
      </div>
    </div>
  );
}

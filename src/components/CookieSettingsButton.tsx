"use client";

import { useTranslations } from "next-intl";
import { CONSENT_EVENT } from "@/lib/analytics";

// Lets a visitor change their cookie choice later (withdrawing consent has to
// be as easy as giving it).
export default function CookieSettingsButton() {
  const t = useTranslations("consent");
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))}
      className="underline hover:text-ink-text"
    >
      {t("settings")}
    </button>
  );
}

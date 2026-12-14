// The privacy policy has a different path in each language (/en/privacy,
// /pt/privacidade), so the app's single-path routing can't express it — this
// is the one place that knows both.
export const PRIVACY_PATH = { en: "/privacy/", pt: "/privacidade/" } as const;

export function privacyPath(locale: string): string {
  return locale === "pt" ? PRIVACY_PATH.pt : PRIVACY_PATH.en;
}

/** The same page in the other language, for the language switcher. */
export function switchPrivacyPath(pathname: string, targetLocale: string): string | null {
  const p = pathname.replace(/\/+$/, "") + "/";
  if (p !== PRIVACY_PATH.en && p !== PRIVACY_PATH.pt) return null;
  return privacyPath(targetLocale);
}

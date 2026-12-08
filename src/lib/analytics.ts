// GA4, behind Consent Mode v2. One GA4 property is shared by
// algarveboatsales.com, grandboats.pt and yamarin.pt.
//
// Rules this module enforces:
//  - Nothing loads from googletagmanager.com until the visitor accepts.
//  - track() drops events unless consent is "granted" — events are never queued.
//  - No personal data ever goes into an event: callers pass only the fields
//    below, empty values are stripped, and URLs are reduced to origin + path.

export const GA_ID = "G-XJF1FF37Y5";
export const SITE = "grandboats.pt";
export const BRAND = "grand";
export const CONSENT_KEY = "abs_consent";
export const CONSENT_EVENT = "abs:open-consent";
export const LINKER_DOMAINS = ["algarveboatsales.com", "grandboats.pt", "yamarin.pt"];

export type Consent = "granted" | "denied";

type GtagFn = (...args: unknown[]) => void;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: GtagFn;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

const w = (): AnalyticsWindow | null => (typeof window === "undefined" ? null : (window as unknown as AnalyticsWindow));

/**
 * Inline script run before anything else: sets up dataLayer/gtag and the
 * Consent Mode v2 defaults (all denied). It loads nothing.
 */
export const CONSENT_DEFAULT_SNIPPET = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`;

export function getConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function storeConsent(value: Consent): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice just won't persist past this page.
  }
}

let loaded = false;

/** Loads gtag.js and configures GA4. Safe to call more than once. */
export function loadAnalytics(): void {
  const win = w();
  if (!win || loaded) return;
  loaded = true;
  win[`ga-disable-${GA_ID}`] = false;

  win.dataLayer = win.dataLayer || [];
  // Same shape as Google's snippet: gtag must push the `arguments` object.
  const gtag: GtagFn =
    win.gtag ??
    function () {
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
  win.gtag = gtag;

  gtag("set", "linker", { domains: LINKER_DOMAINS });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  gtag("consent", "update", {
    ad_storage: "granted",
    analytics_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
  });
  gtag("js", new Date());
  gtag("config", GA_ID);
}

export function acceptConsent(): void {
  storeConsent("granted");
  loadAnalytics();
}

export function declineConsent(): void {
  const win = w();
  storeConsent("denied");
  if (win && loaded && win.gtag) {
    // The tag was loaded earlier in this page (visitor changed their mind):
    // switch collection off. Cookies already set expire on their own.
    win[`ga-disable-${GA_ID}`] = true;
    win.gtag("consent", "update", {
      ad_storage: "denied",
      analytics_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}

// ── Page context ───────────────────────────────────────────────────────────
// Boat pages register what they're about so link and lead events can say which
// boat the visitor was looking at.

export type PageContext = { model?: string; brand?: string; condition?: "new" | "used" };

let context: PageContext = {};

export function setPageContext(next: PageContext): void {
  context = next;
}

export function clearPageContext(): void {
  context = {};
}

// ── Events ─────────────────────────────────────────────────────────────────

export type EventParams = Record<string, string | undefined | null>;

function clean(params: EventParams): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (typeof v !== "string") continue;
    const t = v.trim();
    if (t) out[k] = t;
  }
  return out;
}

/** Sends a GA4 event — only when consent is granted and the tag has loaded. */
export function track(name: string, params: EventParams = {}): void {
  const win = w();
  if (!win || getConsent() !== "granted") return;
  // A returning visitor's first page can fire its event before the banner
  // component has loaded the tag; consent is already granted, so load it now.
  loadAnalytics();
  if (!win.gtag) return;
  win.gtag("event", name, clean({ ...params, site: SITE }));
}

/** Boat context common to the click and lead events. */
export function boatParams(): EventParams {
  return {
    boat_model: context.model,
    brand: context.brand ?? BRAND,
    boat_condition: context.condition,
  };
}

/** origin + path only: no query string, hash or credentials. */
export function stripUrl(url: URL): string {
  return `${url.origin}${url.pathname}`;
}

export type LinkEvent = { name: string; params: EventParams } | null;

const SALES_HOSTS = new Set(["algarveboatsales.com", "www.algarveboatsales.com"]);
const WHATSAPP_HOSTS = new Set(["wa.me", "api.whatsapp.com"]);

/** Maps a clicked link to the event it should fire (pure — easy to test). */
export function classifyLink(href: string, base: string): LinkEvent {
  let url: URL;
  try {
    url = new URL(href, base);
  } catch {
    return null;
  }
  const proto = url.protocol;
  if (proto === "tel:") return { name: "phone_click", params: boatParams() };
  if (proto === "mailto:") return { name: "email_click", params: boatParams() };
  if (proto === "whatsapp:" || ((proto === "https:" || proto === "http:") && WHATSAPP_HOSTS.has(url.hostname))) {
    return { name: "whatsapp_click", params: boatParams() };
  }
  if ((proto === "https:" || proto === "http:") && SALES_HOSTS.has(url.hostname)) {
    return {
      name: "outbound_to_sales",
      params: { brand: context.brand ?? BRAND, link_url: stripUrl(url) },
    };
  }
  return null;
}

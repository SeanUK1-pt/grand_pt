import { describe, expect, it, beforeEach, vi } from "vitest";
import { classifyLink, clearPageContext, setPageContext, stripUrl } from "./analytics";

const BASE = "https://grandboats.pt/en/ranges/golden-line/g680/";

beforeEach(() => clearPageContext());

describe("classifyLink", () => {
  it("maps tel:, mailto: and WhatsApp links to their events", () => {
    expect(classifyLink("tel:+351282045109", BASE)?.name).toBe("phone_click");
    expect(classifyLink("mailto:someone@example.com", BASE)?.name).toBe("email_click");
    expect(classifyLink("https://wa.me/351912345678?text=hi", BASE)?.name).toBe("whatsapp_click");
    expect(classifyLink("https://api.whatsapp.com/send?phone=1", BASE)?.name).toBe("whatsapp_click");
    expect(classifyLink("whatsapp://send?phone=1", BASE)?.name).toBe("whatsapp_click");
  });

  it("flags links to algarveboatsales.com and strips query and hash", () => {
    const hit = classifyLink("https://algarveboatsales.com/pt/boats/x?utm=1&email=a@b.c#top", BASE);
    expect(hit).toEqual({
      name: "outbound_to_sales",
      params: { brand: "grand", link_url: "https://algarveboatsales.com/pt/boats/x" },
    });
  });

  it("ignores ordinary links, other hosts and bad URLs", () => {
    expect(classifyLink("/en/contact/", BASE)).toBeNull();
    expect(classifyLink("https://example.com/", BASE)).toBeNull();
    expect(classifyLink("https://notalgarveboatsales.com/", BASE)).toBeNull();
    expect(classifyLink("http://[bad", BASE)).toBeNull();
  });

  it("carries boat context on contact-link events but never the address or number", () => {
    setPageContext({ model: "G680", condition: "new" });
    const hit = classifyLink("mailto:private@example.com", BASE);
    expect(hit?.params).toEqual({ boat_model: "G680", brand: "grand", boat_condition: "new" });
    expect(JSON.stringify(hit)).not.toContain("private@example.com");
  });
});

describe("stripUrl", () => {
  it("keeps origin and path only", () => {
    expect(stripUrl(new URL("https://a.com/p?q=1#h"))).toBe("https://a.com/p");
  });
});

describe("track", () => {
  it("drops events without consent and sends cleaned params with consent", async () => {
    vi.resetModules();
    const store: Record<string, string> = {};
    const gtag = vi.fn();
    const appended: unknown[] = [];
    vi.stubGlobal("window", {
      localStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v) },
      gtag,
      dataLayer: [],
    });
    vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: (n: unknown) => appended.push(n) } });
    const a = await import("./analytics");

    a.track("view_item", { item_name: "G680" });
    expect(gtag).not.toHaveBeenCalled(); // not loaded, no consent

    a.acceptConsent();
    expect(appended).toHaveLength(1);
    gtag.mockClear();
    a.track("view_item", { item_name: "G680", item_brand: "", item_category: undefined });
    expect(gtag).toHaveBeenCalledWith("event", "view_item", { item_name: "G680", site: "grandboats.pt" });

    a.declineConsent();
    gtag.mockClear();
    a.track("view_item", { item_name: "G680" });
    expect(gtag).not.toHaveBeenCalledWith("event", expect.anything(), expect.anything());
    vi.unstubAllGlobals();
  });
});

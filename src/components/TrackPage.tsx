"use client";

import { useEffect } from "react";
import { clearPageContext, setPageContext, track, type PageContext } from "@/lib/analytics";

type Props = PageContext & {
  /** Boat detail pages only: also send a GA4 view_item for this page. */
  viewItem?: { itemName: string; itemBrand: string; itemCategory: string };
};

let lastViewItem = { key: "", at: 0 };

/**
 * Renders nothing. Registers which boat this page is about so link/lead events
 * can carry it, and (on a boat detail page) sends view_item once per visit to
 * the page. Events that fire without consent are dropped by track().
 */
export default function TrackPage({ model, brand, condition, viewItem }: Props) {
  useEffect(() => {
    setPageContext({ model, brand, condition });
    return clearPageContext;
  }, [model, brand, condition]);

  useEffect(() => {
    if (!viewItem) return;
    // React dev double-invokes effects; ignore a repeat of the same page within
    // a second so each page view sends exactly one event.
    const key = `${window.location.pathname}|${viewItem.itemName}`;
    const now = Date.now();
    if (lastViewItem.key === key && now - lastViewItem.at < 1000) return;
    lastViewItem = { key, at: now };
    track("view_item", {
      item_name: viewItem.itemName,
      item_brand: viewItem.itemBrand,
      item_category: viewItem.itemCategory,
    });
  }, [viewItem?.itemName, viewItem?.itemBrand, viewItem?.itemCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

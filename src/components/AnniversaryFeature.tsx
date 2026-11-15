import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { anniversary } from "@/data/our-story";
import { resolveText } from "@/data/localized-text";

// Home-page feature for Grand's 25th anniversary. Copy lives with the Our Story
// anniversary section (src/data/our-story.ts) so both stay in step.
export default async function AnniversaryFeature() {
  const locale = await getLocale();

  return (
    <section aria-labelledby="home-anniversary-heading" className="bg-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 sm:py-20 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-lg md:mx-0">
          <Image
            src="/images/brand/25-years.jpg"
            alt={resolveText(anniversary.imageAlt, locale)}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 26rem, 90vw"
          />
        </div>

        <div>
          <p className="text-caption font-semibold uppercase tracking-[0.18em] text-ink-text-muted">
            {resolveText(anniversary.eyebrow, locale)}
          </p>
          <h2
            id="home-anniversary-heading"
            className="mt-2 text-headline font-semibold tracking-tight text-balance text-ink-text"
          >
            {resolveText(anniversary.heading, locale)}
          </h2>
          <p className="mt-4 max-w-xl text-body leading-relaxed text-ink-text-muted text-pretty">
            {resolveText(anniversary.homeSummary, locale)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/our-story/"
              className="inline-flex items-center rounded-md bg-pop px-6 py-3 text-body-sm font-semibold text-pop-contrast transition-opacity hover:opacity-90"
            >
              {resolveText(anniversary.homeCta, locale)}
            </Link>
            <Link
              href="/ranges/golden-line/g980/"
              className="text-body-sm font-semibold text-ink-text underline-offset-4 hover:underline"
            >
              {resolveText(anniversary.g980Link, locale)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

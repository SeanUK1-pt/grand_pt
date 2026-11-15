import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ourStory, anniversary } from "@/data/our-story";
import { resolveText } from "@/data/localized-text";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const title = resolveText(ourStory.heading, locale);
  const description = resolveText(ourStory.lead, locale);
  return {
    title,
    description,
    alternates: buildAlternates("/our-story/", locale),
    ...buildOpenGraph(title, description),
  };
}

export default async function OurStoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h1 className="text-headline font-semibold tracking-tight text-balance text-text-strong">
          {resolveText(ourStory.heading, locale)}
        </h1>
        <p className="mt-4 text-lead text-text-muted text-pretty">
          {resolveText(ourStory.lead, locale)}
        </p>

        <div className="mt-12 flex flex-col gap-6 text-left">
          {ourStory.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-body leading-relaxed text-text-muted text-pretty">
              {resolveText(paragraph, locale)}
            </p>
          ))}
        </div>
      </div>
    </section>

    <section aria-labelledby="anniversary-heading" className="bg-surface-muted py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-lg shadow-sm">
          <Image
            src="/images/brand/25-years.jpg"
            alt={resolveText(anniversary.imageAlt, locale)}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 40vw, 90vw"
          />
        </div>

        <div>
          <p className="text-caption font-semibold uppercase tracking-[0.14em] text-text-subtle">
            {resolveText(anniversary.eyebrow, locale)}
          </p>
          <h2
            id="anniversary-heading"
            className="mt-2 text-headline font-semibold tracking-tight text-balance text-text-strong"
          >
            {resolveText(anniversary.heading, locale)}
          </h2>

          <div className="mt-5 flex flex-col gap-4">
            {anniversary.paragraphs.map((p, i) => (
              <p key={i} className="text-body leading-relaxed text-text-muted text-pretty">
                {resolveText(p, locale)}
              </p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-surface-line pt-6 sm:grid-cols-4">
            {anniversary.stats.map((s) => (
              <div key={s.value} className="flex flex-col-reverse justify-end">
                <dt className="text-caption text-text-subtle">{resolveText(s.label, locale)}</dt>
                <dd className="mb-1 text-title font-semibold tracking-tight text-text-strong">
                  {locale === "pt" && s.valuePt ? s.valuePt : s.value}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="mt-8 border-l-2 border-brand pl-5">
            <blockquote className="text-body leading-relaxed text-text-strong text-pretty">
              “{resolveText(anniversary.quote.text, locale)}”
            </blockquote>
            <figcaption className="mt-2 text-body-sm text-text-muted">
              {anniversary.quote.by}, {resolveText(anniversary.quote.role, locale)}
            </figcaption>
          </figure>

          <p className="mt-6">
            <Link href="/ranges/golden-line/g980/" className="text-body-sm font-semibold text-brand hover:underline">
              {resolveText(anniversary.g980Link, locale)}
            </Link>
          </p>
        </div>
      </div>
    </section>
    </>
  );
}

import { redirect } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import PrivacyPolicyPage from "@/components/PrivacyPolicyPage";
import { privacyPolicy } from "@/data/privacy-policy";
import { PRIVACY_PATH } from "@/lib/privacy";
import { buildOpenGraph, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const LOCALE = "en" as const;

export async function generateMetadata() {
  const { title, description } = privacyPolicy[LOCALE];
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${LOCALE}${PRIVACY_PATH[LOCALE]}`,
      languages: {
        en: `${SITE_URL}/en${PRIVACY_PATH.en}`,
        pt: `${SITE_URL}/pt${PRIVACY_PATH.pt}`,
        "x-default": `${SITE_URL}/en${PRIVACY_PATH.en}`,
      },
    },
    ...buildOpenGraph(title, description),
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  // This path belongs to one language; send the other language's visitors to
  // their own version rather than serving the wrong text.
  if (locale !== LOCALE) redirect({ href: PRIVACY_PATH[locale === "pt" ? "pt" : "en"], locale });
  setRequestLocale(locale);
  return <PrivacyPolicyPage policy={privacyPolicy[LOCALE]} />;
}

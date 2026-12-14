"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { privacyPath } from "@/lib/privacy";

// One line under each form: the notice that sending it means the privacy
// policy applies. A link, not a consent checkbox - the legal basis for
// handling an enquiry isn't consent (see the policy).
export default function PrivacyNotice() {
  const t = useTranslations("privacyNotice");
  const locale = useLocale();
  return (
    <p className="text-caption text-text-subtle">
      {t.rich("text", {
        link: (chunks) => (
          <Link href={privacyPath(locale)} data-no-track className="underline underline-offset-2 hover:text-text-strong">
            {chunks}
          </Link>
        ),
      })}
    </p>
  );
}

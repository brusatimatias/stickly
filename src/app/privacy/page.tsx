import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import LegalShell from "@/components/legal/LegalShell";
import { PRIVACY_UPDATED_ON } from "@/content/legal/links";
import PrivacyEn from "@/content/legal/privacy.en";
import PrivacyEs from "@/content/legal/privacy.es";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return { title: t("privacyTitle") };
}

/** The privacy policy, public: Google's OAuth verification links to it. */
export default async function PrivacyPage() {
  const [t, locale] = await Promise.all([getTranslations("metadata"), getLocale()]);
  const Content = locale === "es" ? PrivacyEs : PrivacyEn;

  return (
    <LegalShell title={t("privacyTitle")} updatedOn={PRIVACY_UPDATED_ON}>
      <Content />
    </LegalShell>
  );
}

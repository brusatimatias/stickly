import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import LegalShell from "@/components/legal/LegalShell";
import { TERMS_UPDATED_ON } from "@/content/legal/links";
import TermsEn from "@/content/legal/terms.en";
import TermsEs from "@/content/legal/terms.es";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return { title: t("termsTitle") };
}

/** The terms of service, public like the privacy policy. */
export default async function TermsPage() {
  const [t, locale] = await Promise.all([getTranslations("metadata"), getLocale()]);
  const Content = locale === "es" ? TermsEs : TermsEn;

  return (
    <LegalShell title={t("termsTitle")} updatedOn={TERMS_UPDATED_ON}>
      <Content />
    </LegalShell>
  );
}

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Fragment, type ReactNode } from "react";
import { FOCUS_RING } from "@/components/focusRing";
import { CONTACT_EMAIL, REPOSITORY_URL } from "@/lib/siteMetadata";

const LINK_CLASS = `rounded-sm transition-colors hover:text-zinc-900 hover:underline dark:hover:text-zinc-100 ${FOCUS_RING}`;

/**
 * Privacy, terms, contact and source code links. Only on the sign in screen,
 * the profile and the legal pages: the board keeps the whole screen.
 */
export default function SiteFooter({
  className = "",
  floating = false,
}: {
  className?: string;
  /** Over a busy background (the sign in's stickers): on a translucent pill so it stays legible. */
  floating?: boolean;
}) {
  const t = useTranslations("footer");
  const links: { key: string; node: ReactNode }[] = [
    {
      key: "privacy",
      node: (
        <Link href="/privacy" className={LINK_CLASS}>
          {t("privacy")}
        </Link>
      ),
    },
    {
      key: "terms",
      node: (
        <Link href="/terms" className={LINK_CLASS}>
          {t("terms")}
        </Link>
      ),
    },
    {
      key: "contact",
      node: (
        <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
          {t("contact")}
        </a>
      ),
    },
    {
      key: "github",
      node: (
        <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          GitHub
        </a>
      ),
    },
  ];

  return (
    <footer className={className}>
      <nav
        aria-label={t("label")}
        className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 ${
          floating ? "rounded-full bg-zinc-50/80 px-3 py-1 backdrop-blur-sm dark:bg-black/70" : ""
        }`}
      >
        {links.map(({ key, node }, index) => (
          <Fragment key={key}>
            {index > 0 && <span aria-hidden>·</span>}
            {node}
          </Fragment>
        ))}
      </nav>
    </footer>
  );
}

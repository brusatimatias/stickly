import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { FOCUS_RING } from "@/components/focusRing";
import { ChevronLeftIcon } from "@/components/icons";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import PageHeader from "@/components/PageHeader";
import SiteFooter from "@/components/SiteFooter";
import ThemeToggle from "@/components/ThemeToggle";
import { dayToDate } from "@/lib/datetime";

/**
 * The frame of a legal page (privacy, terms): header, title and the date it
 * last changed. Public, so it works without a session: the back link goes to
 * `/`, which is the board or the sign in screen.
 */
export default async function LegalShell({
  title,
  updatedOn,
  children,
}: {
  title: string;
  /** yyyy-MM-dd */
  updatedOn: string;
  children: ReactNode;
}) {
  const t = await getTranslations("legal");
  const format = await getFormatter();

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader>
        <Link
          href="/"
          className={`flex items-center gap-1 rounded-full py-1.5 pr-3 pl-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50 ${FOCUS_RING}`}
        >
          <ChevronLeftIcon className="h-4 w-4" />
          {t("backToApp")}
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LocaleSwitcher />
        </div>
      </PageHeader>
      <main className="flex flex-1 justify-center bg-zinc-50 px-4 py-10 dark:bg-black">
        <article className="flex w-full max-w-2xl flex-col gap-8 rounded-2xl border border-zinc-200 bg-white p-6 text-sm leading-relaxed text-zinc-700 shadow-xl sm:p-10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
          <header className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t("lastUpdated", {
                date: format.dateTime(dayToDate(updatedOn), { dateStyle: "long", timeZone: "UTC" }),
              })}
            </p>
          </header>
          {children}
        </article>
      </main>
      <SiteFooter className="bg-zinc-50 px-4 pb-6 dark:bg-black" />
    </div>
  );
}

/** A titled part of a legal page. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-amber-500">{children}</ul>;
}

/** An inline link in a legal page: another page of the app, or an external one (new tab) or mailto:. */
export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  const className = `font-medium text-amber-700 underline underline-offset-2 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300 ${FOCUS_RING}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const isExternal = href.startsWith("http");
  return (
    <a href={href} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={className}>
      {children}
    </a>
  );
}

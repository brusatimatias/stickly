import { cleanup, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, test } from "vitest";
import messages from "../../messages/es.json";
import SiteFooter from "@/components/SiteFooter";
import { CONTACT_EMAIL, REPOSITORY_URL } from "@/lib/siteMetadata";

const t = messages.footer;

function renderFooter(floating = false) {
  render(
    <NextIntlClientProvider locale="es" messages={messages}>
      <SiteFooter floating={floating} />
    </NextIntlClientProvider>
  );
  return screen.getByRole("navigation", { name: t.label });
}

afterEach(cleanup);

describe("SiteFooter", () => {
  test("links the legal pages, the contact email and the repository, in that order", () => {
    const nav = renderFooter();

    const links = within(nav).getAllByRole("link");
    expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
      [t.privacy, "/privacy"],
      [t.terms, "/terms"],
      [t.contact, `mailto:${CONTACT_EMAIL}`],
      ["GitHub", REPOSITORY_URL],
    ]);
  });

  test("opens only the repository in a new tab", () => {
    const nav = renderFooter();

    const github = within(nav).getByRole("link", { name: "GitHub" });
    expect(github.getAttribute("target")).toBe("_blank");
    expect(github.getAttribute("rel")).toBe("noopener noreferrer");
    expect(within(nav).getByRole("link", { name: t.privacy }).getAttribute("target")).toBeNull();
  });

  test("the floating variant sits on a translucent backdrop", () => {
    expect(renderFooter(true).className).toContain("backdrop-blur-sm");
    cleanup();
    expect(renderFooter(false).className).not.toContain("backdrop-blur-sm");
  });
});

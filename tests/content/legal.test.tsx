import { cleanup, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, describe, expect, test } from "vitest";
import { GOOGLE_PERMISSIONS_URL, GOOGLE_USER_DATA_POLICY_URL } from "@/content/legal/links";
import PrivacyEn from "@/content/legal/privacy.en";
import PrivacyEs from "@/content/legal/privacy.es";
import TermsEn from "@/content/legal/terms.en";
import TermsEs from "@/content/legal/terms.es";
import { CONTACT_EMAIL } from "@/lib/siteMetadata";

afterEach(cleanup);

function hrefs(Content: ComponentType) {
  render(<Content />);
  return screen.getAllByRole("link").map((link) => link.getAttribute("href"));
}

function sectionCount(Content: ComponentType) {
  render(<Content />);
  const count = screen.getAllByRole("heading", { level: 2 }).length;
  cleanup();
  return count;
}

describe.each([
  ["en", PrivacyEn],
  ["es", PrivacyEs],
])("privacy policy (%s)", (_, Privacy) => {
  test("links Google's user data policy, the account's permissions and the contact email", () => {
    expect(hrefs(Privacy)).toEqual(
      expect.arrayContaining([GOOGLE_USER_DATA_POLICY_URL, GOOGLE_PERMISSIONS_URL, `mailto:${CONTACT_EMAIL}`])
    );
  });

  test("states the Limited Use requirements, as Google's verification asks", () => {
    render(<Privacy />);
    expect(document.body.textContent).toContain("Limited Use");
  });

  test("opens external links in a new tab", () => {
    render(<Privacy />);
    const policy = screen
      .getAllByRole("link")
      .find((link) => link.getAttribute("href") === GOOGLE_USER_DATA_POLICY_URL)!;
    expect(policy.getAttribute("target")).toBe("_blank");
    expect(policy.getAttribute("rel")).toBe("noopener noreferrer");
  });
});

describe.each([
  ["en", TermsEn],
  ["es", TermsEs],
])("terms of service (%s)", (_, Terms) => {
  test("links the privacy policy in the same tab and the contact email", () => {
    render(<Terms />);
    const privacy = screen.getAllByRole("link").find((link) => link.getAttribute("href") === "/privacy")!;
    expect(privacy.getAttribute("target")).toBeNull();
    expect(screen.getByRole("link", { name: CONTACT_EMAIL }).getAttribute("href")).toBe(`mailto:${CONTACT_EMAIL}`);
  });
});

describe("translations", () => {
  test("each language has the same sections", () => {
    expect(sectionCount(PrivacyEs)).toBe(sectionCount(PrivacyEn));
    expect(sectionCount(TermsEs)).toBe(sectionCount(TermsEn));
  });
});

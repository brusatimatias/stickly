import { describe, expect, test } from "vitest";
import { matchesAccountEmail } from "@/lib/account";

describe("matchesAccountEmail", () => {
  test("matches the email regardless of case and surrounding spaces", () => {
    expect(matchesAccountEmail("  Ana@Example.com ", "ana@example.com")).toBe(true);
  });

  test("rejects a different email, an empty one or a non-string", () => {
    expect(matchesAccountEmail("ana@example.org", "ana@example.com")).toBe(false);
    expect(matchesAccountEmail("", "ana@example.com")).toBe(false);
    expect(matchesAccountEmail(undefined, "ana@example.com")).toBe(false);
    expect(matchesAccountEmail({ email: "ana@example.com" }, "ana@example.com")).toBe(false);
  });
});

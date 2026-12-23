/**
 * Whether what the user typed to confirm deleting their account is their
 * email. Case and surrounding spaces don't matter, the same as signing in.
 * Pure (no server imports) so the dialog can enable its button with it.
 */
export function matchesAccountEmail(input: unknown, email: string): boolean {
  return typeof input === "string" && input.trim().toLowerCase() === email.trim().toLowerCase();
}

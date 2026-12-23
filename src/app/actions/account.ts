"use server";

import { after } from "next/server";
import { signOut } from "@/auth";
import { matchesAccountEmail } from "@/lib/account";
import { getRevocableGoogleToken, revokeGoogleToken } from "@/lib/googleCalendar";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/session";

/**
 * Deletes the user and everything they own (notes, chat usage, WhatsApp
 * history and link code, push devices: the relations cascade), revokes the
 * app's access to their Google account and signs them out. Events already
 * synced to Google Calendar stay there, unlinked.
 */
export async function deleteAccount(confirmationEmail: string) {
  const userId = await requireUserId();

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
  if (user) {
    if (!matchesAccountEmail(confirmationEmail, user.email)) {
      throw new Error("EMAIL_CONFIRMATION_MISMATCH");
    }
    // Read before deleting, revoked after: a failed delete keeps Calendar working.
    const googleToken = await getRevocableGoogleToken(userId);
    await prisma.user.delete({ where: { id: userId } });
    if (googleToken) {
      after(() => revokeGoogleToken(userId, googleToken));
    }
  }
  // Already gone (deleted from another tab): just end this session too.
  await signOut({ redirectTo: "/" });
}

import { beforeEach, describe, expect, test, vi } from "vitest";

const mockPrisma = vi.hoisted(() => ({
  user: { findUnique: vi.fn(), delete: vi.fn() },
}));
const mockAuth = vi.hoisted(() => vi.fn());
const mockSignOut = vi.hoisted(() => vi.fn());
const mockAfter = vi.hoisted(() => vi.fn());
const mockGoogle = vi.hoisted(() => ({
  getRevocableGoogleToken: vi.fn(),
  revokeGoogleToken: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({ prisma: mockPrisma }));
vi.mock("@/auth", () => ({ auth: mockAuth, signOut: mockSignOut }));
vi.mock("next/server", () => ({ after: mockAfter }));
vi.mock("@/lib/googleCalendar", () => mockGoogle);

import { deleteAccount } from "@/app/actions/account";

const SESSION = { user: { id: "user-1" } };

beforeEach(() => {
  vi.clearAllMocks();
  mockAuth.mockResolvedValue(SESSION);
  mockPrisma.user.findUnique.mockResolvedValue({ email: "ana@example.com" });
  mockPrisma.user.delete.mockResolvedValue({});
  mockGoogle.getRevocableGoogleToken.mockResolvedValue("refresh-1");
});

describe("deleteAccount", () => {
  test("rejects when there's no session", async () => {
    mockAuth.mockResolvedValue(null);

    await expect(deleteAccount("ana@example.com")).rejects.toThrow("UNAUTHORIZED");
    expect(mockPrisma.user.delete).not.toHaveBeenCalled();
    expect(mockSignOut).not.toHaveBeenCalled();
  });

  test("rejects an email that isn't the account's, deleting nothing", async () => {
    await expect(deleteAccount("someone@example.com")).rejects.toThrow("EMAIL_CONFIRMATION_MISMATCH");
    expect(mockPrisma.user.delete).not.toHaveBeenCalled();
    expect(mockGoogle.getRevocableGoogleToken).not.toHaveBeenCalled();
    expect(mockSignOut).not.toHaveBeenCalled();
  });

  test("deletes the user, revokes Google after the response and signs out", async () => {
    await deleteAccount(" Ana@Example.com ");

    expect(mockPrisma.user.delete).toHaveBeenCalledWith({ where: { id: "user-1" } });
    expect(mockGoogle.revokeGoogleToken).not.toHaveBeenCalled();
    expect(mockAfter).toHaveBeenCalledTimes(1);
    await mockAfter.mock.calls[0][0]();
    expect(mockGoogle.revokeGoogleToken).toHaveBeenCalledWith("user-1", "refresh-1");
    expect(mockSignOut).toHaveBeenCalledWith({ redirectTo: "/" });
  });

  test("reads the Google token before deleting the user, which takes it along", async () => {
    await deleteAccount("ana@example.com");

    const readAt = mockGoogle.getRevocableGoogleToken.mock.invocationCallOrder[0];
    const deletedAt = mockPrisma.user.delete.mock.invocationCallOrder[0];
    expect(readAt).toBeLessThan(deletedAt);
  });

  test("skips the revocation when the user has no Google token", async () => {
    mockGoogle.getRevocableGoogleToken.mockResolvedValue(null);

    await deleteAccount("ana@example.com");

    expect(mockPrisma.user.delete).toHaveBeenCalled();
    expect(mockAfter).not.toHaveBeenCalled();
    expect(mockSignOut).toHaveBeenCalled();
  });

  test("doesn't revoke or sign out when deleting fails", async () => {
    mockPrisma.user.delete.mockRejectedValue(new Error("db down"));

    await expect(deleteAccount("ana@example.com")).rejects.toThrow("db down");
    expect(mockAfter).not.toHaveBeenCalled();
    expect(mockSignOut).not.toHaveBeenCalled();
  });

  test("just signs out when the user is already gone", async () => {
    mockPrisma.user.findUnique.mockResolvedValue(null);

    await deleteAccount("ana@example.com");

    expect(mockPrisma.user.delete).not.toHaveBeenCalled();
    expect(mockSignOut).toHaveBeenCalledWith({ redirectTo: "/" });
  });
});

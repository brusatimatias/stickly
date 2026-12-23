import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import messages from "../../../messages/es.json";

const mockDeleteAccount = vi.hoisted(() => vi.fn());
const mockForgetThisDevice = vi.hoisted(() => vi.fn());

vi.mock("@/app/actions/account", () => ({ deleteAccount: mockDeleteAccount }));
vi.mock("@/components/auth/SignOutForm", () => ({ forgetThisDevice: mockForgetThisDevice }));

import DeleteAccountSection from "@/components/profile/DeleteAccountSection";

const EMAIL = "ana@example.com";
const t = messages.profile.deleteAccount;

function renderSection() {
  render(
    <NextIntlClientProvider locale="es" messages={messages} timeZone="UTC">
      <DeleteAccountSection email={EMAIL} />
    </NextIntlClientProvider>
  );
}

function openDialog() {
  fireEvent.click(screen.getByRole("button", { name: t.delete }));
  return {
    input: screen.getByRole("textbox", {
      name: t.emailLabel.replace("{email}", EMAIL),
    }) as HTMLInputElement,
    confirm: screen.getByRole("button", { name: t.confirm }) as HTMLButtonElement,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mockForgetThisDevice.mockResolvedValue(undefined);
  mockDeleteAccount.mockResolvedValue(undefined);
});

afterEach(cleanup);

describe("DeleteAccountSection", () => {
  test("keeps the confirm button off until the account's email is typed", () => {
    renderSection();
    const { input, confirm } = openDialog();

    expect(document.activeElement).toBe(input);
    expect(confirm.disabled).toBe(true);
    fireEvent.change(input, { target: { value: "otra@example.com" } });
    expect(confirm.disabled).toBe(true);
    fireEvent.change(input, { target: { value: " Ana@Example.com" } });
    expect(confirm.disabled).toBe(false);
  });

  test("turns this device's notifications off, then deletes with the typed email", async () => {
    renderSection();
    const { input, confirm } = openDialog();
    fireEvent.change(input, { target: { value: EMAIL } });

    await act(async () => {
      fireEvent.click(confirm);
    });

    expect(mockDeleteAccount).toHaveBeenCalledWith(EMAIL);
    expect(mockForgetThisDevice.mock.invocationCallOrder[0]).toBeLessThan(
      mockDeleteAccount.mock.invocationCallOrder[0]
    );
  });

  test("Enter confirms only once the email matches", async () => {
    renderSection();
    const { input } = openDialog();

    fireEvent.keyDown(input, { key: "Enter" });
    expect(mockDeleteAccount).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: EMAIL } });
    await act(async () => {
      fireEvent.keyDown(input, { key: "Enter" });
    });
    expect(mockDeleteAccount).toHaveBeenCalledWith(EMAIL);
  });

  test("closes the dialog and shows an error when deleting fails", async () => {
    mockDeleteAccount.mockRejectedValue(new Error("EMAIL_CONFIRMATION_MISMATCH"));
    renderSection();
    const { input, confirm } = openDialog();
    fireEvent.change(input, { target: { value: EMAIL } });

    await act(async () => {
      fireEvent.click(confirm);
    });

    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe(messages.errors.GENERIC);
  });

  test("cancelling clears what was typed", () => {
    renderSection();
    const { input } = openDialog();
    fireEvent.change(input, { target: { value: EMAIL } });

    fireEvent.click(screen.getByRole("button", { name: messages.board.cancel }));

    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(openDialog().input.value).toBe("");
  });
});

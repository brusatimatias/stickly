"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { deleteAccount } from "@/app/actions/account";
import { forgetThisDevice } from "@/components/auth/SignOutForm";
import ConfirmDialog from "@/components/board/ConfirmDialog";
import {
  DANGER_BUTTON,
  HINT_CLASS,
  INPUT_CLASS,
  LABEL_CLASS,
  SECTION_CLASS,
  StatusMessage,
  type Status,
} from "@/components/profile/ui";
import { matchesAccountEmail } from "@/lib/account";

/**
 * Deletes the account after the user types their email in a dialog. The
 * server checks the email again; on success it signs out and goes to the
 * sign in screen, so there's nothing to show here but errors.
 */
export default function DeleteAccountSection({ email }: { email: string }) {
  const t = useTranslations("profile.deleteAccount");
  const tErrors = useTranslations("errors");
  const [isConfirming, setIsConfirming] = useState(false);
  const [typedEmail, setTypedEmail] = useState("");
  const [status, setStatus] = useState<Status>(null);
  const [isPending, startTransition] = useTransition();
  const canConfirm = matchesAccountEmail(typedEmail, email) && !isPending;

  function closeDialog() {
    setIsConfirming(false);
    setTypedEmail("");
  }

  function confirm() {
    if (!canConfirm) return;
    setStatus(null);
    startTransition(async () => {
      try {
        // Before deleting: the subscription goes with the account anyway,
        // but the browser would keep it until told otherwise, and the action
        // ends in a sign out redirect that leaves no code to run after it.
        // If the delete then fails (rare: the email was already checked
        // here), this device's notifications stay off until turned on again.
        await forgetThisDevice();
        await deleteAccount(typedEmail);
      } catch {
        closeDialog();
        setStatus({ type: "error", text: tErrors("GENERIC") });
      }
    });
  }

  return (
    <section className={SECTION_CLASS}>
      <h2 className={LABEL_CLASS}>{t("title")}</h2>
      <p className={HINT_CLASS}>{t("hint")}</p>
      <button
        type="button"
        onClick={() => setIsConfirming(true)}
        disabled={isPending}
        className={`self-start ${DANGER_BUTTON}`}
      >
        {t("delete")}
      </button>
      <StatusMessage status={status} />
      {isConfirming && (
        <ConfirmDialog
          title={t("confirmTitle")}
          message={t("confirmMessage")}
          confirmLabel={t("confirm")}
          confirmDisabled={!canConfirm}
          onConfirm={confirm}
          onCancel={closeDialog}
        >
          <label className="flex flex-col gap-1">
            <span className={HINT_CLASS}>{t("emailLabel", { email })}</span>
            <input
              type="email"
              autoFocus
              autoComplete="off"
              value={typedEmail}
              onChange={(event) => setTypedEmail(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") confirm();
              }}
              className={INPUT_CLASS}
            />
          </label>
        </ConfirmDialog>
      )}
    </section>
  );
}

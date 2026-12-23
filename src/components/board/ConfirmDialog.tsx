"use client";

import { useTranslations } from "next-intl";
import { type ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { WarningIcon } from "@/components/icons";

export default function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
  confirmDisabled = false,
  children,
}: {
  title: string;
  message: string;
  /** Defaults to "Delete note", the board's use. */
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  /** Keeps the confirm button off until what `children` asks for is done. */
  confirmDisabled?: boolean;
  /** Below the message, e.g. a field to type a confirmation into. */
  children?: ReactNode;
}) {
  const t = useTranslations("board");
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Cancel by default, unless something in `children` took focus (autoFocus).
    if (!dialogRef.current?.contains(document.activeElement)) {
      cancelRef.current?.focus();
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return createPortal(
    <div
      className="animate-overlay-in fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={(event) => {
        event.stopPropagation();
        onCancel();
      }}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-dialog-in flex w-full max-w-xs flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <WarningIcon className="h-5 w-5" />
          </div>
          <div className="flex flex-col gap-0.5 pt-1">
            <p id="confirm-dialog-title" className="font-semibold text-zinc-900 dark:text-zinc-100">
              {title}
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{message}</p>
          </div>
        </div>
        {children}
        <div className="flex justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-full border border-zinc-300 px-4 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {t("cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={confirmDisabled}
            className="cursor-pointer rounded-full bg-red-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            {confirmLabel ?? t("deleteNote")}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

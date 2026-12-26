"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  closeLabel?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

/**
 * Accessible native `<dialog>` modal:
 * - Opened via `showModal()` for top-layer, inert background, Esc, and focus return.
 * - Declarative `closedby="any"` + `useDialogBehavior` Safari pointer fallback.
 * - Level-1 heading referenced by `aria-labelledby` (no redundant role/aria-modal).
 */
export function ModalDialog({
  open,
  onClose,
  title,
  subtitle,
  closeLabel = "Close dialog",
  children,
  maxWidthClass = "max-w-2xl",
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useDialogBehavior(dialogRef, onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const closedByProps = { closedby: "any" } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`mahadev-dialog ${maxWidthClass}`}
      {...closedByProps}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ivory-200 bg-ivory-50/95 px-6 py-4 backdrop-blur-sm">
        <div className="min-w-0">
          <h1
            id={titleId}
            className="font-display text-2xl font-semibold leading-tight text-velvet-950 sm:text-3xl"
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={closeLabel}
          autoFocus
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory-200 bg-white text-velvet-950 transition hover:border-saffron hover:bg-saffron-soft"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 py-5">{children}</div>
    </dialog>
  );
}

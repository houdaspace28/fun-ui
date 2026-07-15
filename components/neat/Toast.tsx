"use client";

import { useEffect } from "react";

export type ToastVariant = "note" | "win" | "oops";

const VARIANTS: Record<ToastVariant, { mark: string; chip: string }> = {
  note: { mark: "i", chip: "bg-white" },
  win: { mark: "✓", chip: "bg-[#B9F6CA]" },
  oops: { mark: "!", chip: "bg-[#FFAB91]" },
};

export type ToastProps = {
  variant?: ToastVariant;
  title: string;
  description?: string;
  onClose?: () => void;
  /** auto-dismiss after N ms; omit to keep it up until closed */
  duration?: number;
};

/** One toast. Compose them yourself, or drop them into <ToastStack>. */
export function Toast({
  variant = "note",
  title,
  description,
  onClose,
  duration,
}: ToastProps) {
  useEffect(() => {
    if (!duration || !onClose) return;
    const id = setTimeout(onClose, duration);
    return () => clearTimeout(id);
  }, [duration, onClose]);

  const { mark, chip } = VARIANTS[variant];

  return (
    <div
      role="status"
      aria-live="polite"
      className="neat-pop-in pointer-events-auto flex w-full items-start gap-3 rounded-2xl border border-black bg-white p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
    >
      <span
        aria-hidden="true"
        className={`mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black text-xs font-bold ${chip}`}
      >
        {mark}
      </span>

      <div className="flex-1 leading-tight">
        <p className="text-sm font-bold">{title}</p>
        {description && (
          <p className="mt-0.5 text-xs text-neutral-500">{description}</p>
        )}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="-mr-1 -mt-1 shrink-0 rounded-full p-1 text-neutral-400 transition-colors hover:text-black"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

/**
 * Pins a column of toasts to a corner. Fixed positioning, so mount it once near
 * the root — on mobile it spans the full width instead of hugging the corner.
 */
export function ToastStack({
  children,
  position = "bottom-right",
}: {
  children: React.ReactNode;
  position?: "bottom-right" | "top-right" | "top-center";
}) {
  const PLACEMENT = {
    "bottom-right": "bottom-4 left-4 right-4 sm:left-auto sm:items-end",
    "top-right": "top-4 left-4 right-4 sm:left-auto sm:items-end",
    "top-center":
      "top-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2",
  } as const;

  return (
    <div
      className={`pointer-events-none fixed z-50 flex flex-col gap-2 sm:w-full sm:max-w-sm ${PLACEMENT[position]}`}
    >
      {children}
    </div>
  );
}

export default Toast;

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Scribble from "@/components/neat/Scribble";
import CodeBlock from "./CodeBlock";
import type { ComponentEntry } from "./registry";

type Tab = "preview" | "code";

// false on the server / during hydration, true once mounted on the client —
// keeps the portal SSR-safe without a setState-in-effect.
const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export default function ComponentSheet({
  entry,
  open,
  onClose,
}: {
  entry: ComponentEntry | null;
  open: boolean;
  onClose: () => void;
}) {
  const isClient = useIsClient();
  if (!open || !entry || !isClient) return null;
  // The panel mounts only while open, so its tab state resets on every open
  // and the a11y effect runs on open / cleans up on close.
  return createPortal(
    <SheetPanel entry={entry} onClose={onClose} />,
    document.body,
  );
}

function SheetPanel({
  entry,
  onClose,
}: {
  entry: ComponentEntry;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>("preview");
  const panelRef = useRef<HTMLDivElement>(null);

  // scroll-lock, Escape, focus trap, and focus return — the a11y essentials
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => panelRef.current?.focus());

    function onKeyDown(e: KeyboardEvent) {
      // a component demo may open its own dialog on top of us (the Modal docs
      // do exactly that) — only the topmost dialog handles keys.
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs[dialogs.length - 1] !== panelRef.current) return;

      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="neat-fade-in fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="neat-sheet-title"
        tabIndex={-1}
        className="neat-slide-in-right absolute right-0 top-0 flex h-dvh w-full max-w-[600px] flex-col border-l border-black bg-white shadow-2xl outline-none lg:max-w-[820px]"
      >
        {/* header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-black/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2
              id="neat-sheet-title"
              className="text-2xl font-medium underline"
            >
              {entry.name}
            </h2>
            <p className="mt-1 text-sm text-neutral-500">{entry.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 rounded-full p-1 text-neutral-500 transition-colors hover:text-black"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* tabs */}
        <div
          className="flex shrink-0 items-center gap-1 px-5 pt-4 sm:px-6"
          role="tablist"
        >
          {(["preview", "code"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                tab === t
                  ? "font-medium text-black"
                  : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              {tab === t && <Scribble className="text-black" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>

        {/* scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-3 sm:px-6">
          {tab === "preview" ? (
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-black bg-[radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] bg-white [background-size:16px_16px] p-6">
              {entry.preview}
            </div>
          ) : (
            <CodeBlock files={entry.files} />
          )}
        </div>
      </div>
    </div>
  );
}

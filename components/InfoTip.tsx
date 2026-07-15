"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * A little "i" that explains a folder in plain words. Opens on hover and focus
 * for mice and keyboards, and on tap for touch (where hover doesn't exist).
 */
export default function InfoTip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const id = useId();

  // Escape closes it, and a tap elsewhere dismisses the touch-opened one
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onPointerDown(e: PointerEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <span ref={wrapRef} className="relative inline-flex">
      <button
        type="button"
        aria-label={`what's in ${label}?`}
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="flex h-4 w-4 items-center justify-center rounded-full border border-neutral-400 text-[9px] font-bold leading-none text-neutral-400 transition-colors hover:border-black hover:text-black"
      >
        i
      </button>

      {open && (
        <span
          role="tooltip"
          id={id}
          className="neat-pop-in pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-44 -translate-x-1/2 rounded-xl border border-black bg-white p-2 text-center text-[11px] font-normal leading-snug shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
        >
          {children}
        </span>
      )}
    </span>
  );
}

"use client";

import { useState } from "react";
import ComponentSheet from "./ComponentSheet";
import { REGISTRY, type ComponentEntry } from "./registry";

/** lucide/arrow-right */
function ArrowRight() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/**
 * The clickable component list for a pack. Each item opens the documentation
 * modal for that component (name → live preview → copyable source).
 */
export default function PackList({ slugs }: { slugs: string[] }) {
  const [entry, setEntry] = useState<ComponentEntry | null>(null);
  const [open, setOpen] = useState(false);

  const items = slugs.map((slug) => REGISTRY[slug]).filter(Boolean);

  return (
    <>
      <nav className="flex flex-col gap-4">
        {items.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => {
              setEntry(item);
              setOpen(true);
            }}
            className="group flex w-fit items-center gap-2"
          >
            <ArrowRight />
            <span className="text-lg underline sm:text-2xl">{item.name}</span>
          </button>
        ))}
      </nav>

      <ComponentSheet
        entry={entry}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

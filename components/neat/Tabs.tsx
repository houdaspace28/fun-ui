"use client";

import { useRef } from "react";
import Scribble from "./Scribble";

export type Tab = { value: string; label: string };

export type TabsProps = {
  items: Tab[];
  value: string;
  onChange: (value: string) => void;
  /** names the tablist for screen readers */
  label: string;
  className?: string;
};

/**
 * Tabs, with the keyboard behaviour the pattern actually requires: arrows move
 * between tabs, Home/End jump to the ends, and only the selected tab is in the
 * tab order (roving tabindex) so Tab itself takes you into the panel.
 */
export default function Tabs({
  items,
  value,
  onChange,
  label,
  className = "",
}: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null);

  function focusTab(index: number) {
    const tabs = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[index]?.focus();
    const next = items[index];
    if (next) onChange(next.value);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const i = items.findIndex((t) => t.value === value);
    if (i === -1) return;

    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        focusTab((i + 1) % items.length);
        break;
      case "ArrowLeft":
        e.preventDefault();
        focusTab((i - 1 + items.length) % items.length);
        break;
      case "Home":
        e.preventDefault();
        focusTab(0);
        break;
      case "End":
        e.preventDefault();
        focusTab(items.length - 1);
        break;
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`flex flex-wrap items-center gap-1 ${className}`}
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.value)}
            className={`relative rounded-full px-4 py-1.5 text-sm transition-colors duration-150 ease-out ${
              selected
                ? "font-medium text-black"
                : "text-neutral-400 hover:text-neutral-700"
            }`}
          >
            {selected && <Scribble className="text-black" />}
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

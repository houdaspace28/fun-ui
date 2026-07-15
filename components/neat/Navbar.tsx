"use client";

import { useState } from "react";
import Scribble from "./Scribble";

type NavItem = { label: string; href?: string };

/**
 * Navbar — a floating pill nav with a hand-drawn "active" marker.
 * Container-responsive: it collapses to a menu button when its container
 * gets narrow (not the viewport), so it adapts anywhere you drop it.
 */
export default function Navbar({
  brand = "neat",
  items = [{ label: "About" }, { label: "Features" }, { label: "Pricing" }],
  cta = "get started",
  defaultActive,
}: {
  brand?: string;
  items?: NavItem[];
  cta?: string;
  defaultActive?: string;
}) {
  const [active, setActive] = useState(defaultActive ?? items[0]?.label);
  const [open, setOpen] = useState(false);

  return (
    <nav className="@container w-full">
      <div className="flex items-center justify-between gap-4 rounded-full border border-black bg-white px-4 py-2.5 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
        {/* brand */}
        <a
          href="#"
          className="flex shrink-0 items-center gap-2 font-bold"
          onClick={(e) => e.preventDefault()}
        >
          <span className="inline-block h-3.5 w-3.5 rounded-full bg-black" />
          {brand}
        </a>

        {/* inline items (wide container) */}
        <ul className="hidden items-center gap-1 @md:flex">
          {items.map((item) => {
            const isActive = item.label === active;
            return (
              <li key={item.label} className="relative">
                <button
                  type="button"
                  onClick={() => setActive(item.label)}
                  className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "font-medium text-black"
                      : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {isActive && <Scribble className="text-black" />}
                  <span className="relative">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* cta (wide container) */}
        {cta && (
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="hidden shrink-0 rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white transition-transform hover:-rotate-2 @md:inline-block"
          >
            {cta}
          </a>
        )}

        {/* menu toggle (narrow container) */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-8 shrink-0 flex-col items-center justify-center gap-1 @md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-black transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-black transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-black transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* collapsed menu (narrow container) */}
      {open && (
        <ul className="mt-2 flex flex-col gap-1 rounded-2xl border border-black bg-white p-2 @md:hidden">
          {items.map((item) => {
            const isActive = item.label === active;
            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(item.label);
                    setOpen(false);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
                    isActive
                      ? "bg-black font-medium text-white"
                      : "text-neutral-500 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
          {cta && (
            <li className="mt-1">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="block rounded-xl border border-black px-3 py-2 text-center text-sm font-medium"
              >
                {cta}
              </a>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
}

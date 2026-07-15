"use client";

import { useState } from "react";
import Scribble from "./Scribble";

type SidebarItem = { label: string; icon: keyof typeof ICONS };
type SidebarSection = { title?: string; items: SidebarItem[] };

/** A tiny inline icon set (lucide-style) so the component ships dependency-free. */
const ICONS = {
  home: "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5",
  layers: "m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5",
  inbox: "M3 12h5l2 3h4l2-3h5M3 12l3-8h12l3 8v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6Z",
  star: "m12 3 2.9 6 6.1.9-4.5 4.3 1.1 6.1-5.6-3-5.6 3 1.1-6.1L3 9.9 9 9l3-6Z",
  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 3h-4l-.4 2.5a7 7 0 0 0-1.7 1l-2.4-1-2 3.4L4 11a7 7 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6a7 7 0 0 0 .1-1Z",
} as const;

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path d={path} />
    </svg>
  );
}

/**
 * Sidebar — a vertical nav sharing the navbar's language: clean panel, gray
 * inactive items, and the hand-drawn Scribble on whatever is active.
 */
export default function Sidebar({
  brand = "neat",
  sections = DEFAULT_SECTIONS,
  defaultActive = "Home",
}: {
  brand?: string;
  sections?: SidebarSection[];
  defaultActive?: string;
}) {
  const [active, setActive] = useState(defaultActive);

  return (
    <aside className="flex h-full w-56 flex-col rounded-2xl border border-black bg-white shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
      {/* brand */}
      <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3 font-bold">
        <span className="inline-block h-3.5 w-3.5 rounded-full bg-black" />
        {brand}
      </div>

      {/* sections */}
      <nav className="flex-1 overflow-y-auto p-2">
        {sections.map((section, i) => (
          <div key={section.title ?? i} className="mb-2">
            {section.title && (
              <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                {section.title}
              </p>
            )}
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const isActive = item.label === active;
                return (
                  <li key={item.label} className="relative">
                    <button
                      type="button"
                      onClick={() => setActive(item.label)}
                      className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "font-medium text-black"
                          : "text-neutral-400 hover:text-neutral-700"
                      }`}
                    >
                      {isActive && <Scribble className="text-black" />}
                      <span className="relative flex items-center gap-2.5">
                        <Icon path={ICONS[item.icon]} />
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* footer */}
      <div className="flex items-center gap-2 border-t border-black/10 px-4 py-3">
        <span className="inline-block h-6 w-6 rounded-full bg-neutral-200" />
        <div className="leading-tight">
          <p className="text-xs font-medium">houda</p>
          <p className="text-[10px] text-neutral-400">free plan</p>
        </div>
      </div>
    </aside>
  );
}

const DEFAULT_SECTIONS: SidebarSection[] = [
  {
    items: [
      { label: "Home", icon: "home" },
      { label: "Projects", icon: "layers" },
      { label: "Inbox", icon: "inbox" },
    ],
  },
  {
    title: "workspace",
    items: [
      { label: "Favorites", icon: "star" },
      { label: "Settings", icon: "settings" },
    ],
  },
];

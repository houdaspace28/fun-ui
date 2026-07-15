import Navbar from "@/components/neat/Navbar";
import Sidebar from "@/components/neat/Sidebar";
import type { CodeFile } from "./CodeBlock";

export type ComponentEntry = {
  slug: string;
  name: string;
  description: string;
  preview: React.ReactNode;
  files: CodeFile[];
};

// The shared hand-drawn highlight — every component references this one file,
// so it's shown alongside each component instead of being a dangling import.
const SCRIBBLE_CODE = `export default function Scribble({ className = "", strokeWidth = 2 }) {
  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={"pointer-events-none absolute inset-0 h-full w-full " + className}
    >
      <path
        d="M9 7C34 2.5 92 3 112 8C118 10 116 33 111 37C83 42 30 40.5 8.5 36.5C2.5 34.5 3.5 10.5 9 7Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        style={{ transformOrigin: "center", transform: "rotate(-1.2deg)" }}
      />
    </svg>
  );
}`;

const NAVBAR_CODE = `"use client";

import { useState } from "react";
import Scribble from "./Scribble";

export default function Navbar({
  brand = "neat",
  items = [{ label: "About" }, { label: "Features" }, { label: "Pricing" }],
  cta = "get started",
  defaultActive,
}) {
  const [active, setActive] = useState(defaultActive ?? items[0]?.label);
  const [open, setOpen] = useState(false);

  return (
    <nav className="@container w-full">
      <div className="flex items-center justify-between gap-4 rounded-full border border-black bg-white px-4 py-2.5 shadow-[3px_3px_0_0_#000]">
        <a href="#" className="flex items-center gap-2 font-bold">
          <span className="h-3.5 w-3.5 rounded-full bg-black" />
          {brand}
        </a>

        <ul className="hidden items-center gap-1 @md:flex">
          {items.map((item) => {
            const isActive = item.label === active;
            return (
              <li key={item.label} className="relative">
                <button
                  onClick={() => setActive(item.label)}
                  className={
                    "relative rounded-full px-4 py-1.5 text-sm " +
                    (isActive ? "font-medium text-black" : "text-neutral-400 hover:text-neutral-700")
                  }
                >
                  {isActive && <Scribble className="text-black" />}
                  <span className="relative">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <a
          href="#"
          className="hidden rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white hover:-rotate-2 @md:inline-block"
        >
          {cta}
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-8 flex-col items-center justify-center gap-1 @md:hidden"
        >
          <span className="h-0.5 w-5 bg-black" />
          <span className="h-0.5 w-5 bg-black" />
          <span className="h-0.5 w-5 bg-black" />
        </button>
      </div>

      {open && (
        <ul className="mt-2 flex flex-col gap-1 rounded-2xl border border-black bg-white p-2 @md:hidden">
          {items.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => { setActive(item.label); setOpen(false); }}
                className={
                  "w-full rounded-xl px-3 py-2 text-left text-sm " +
                  (item.label === active ? "bg-black font-medium text-white" : "text-neutral-500 hover:bg-neutral-100")
                }
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}`;

const SIDEBAR_CODE = `"use client";

import { useState } from "react";
import Scribble from "./Scribble";

const ICONS = {
  home: "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5",
  layers: "m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5",
  inbox: "M3 12h5l2 3h4l2-3h5M3 12l3-8h12l3 8v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6Z",
  star: "m12 3 2.9 6 6.1.9-4.5 4.3 1.1 6.1-5.6-3-5.6 3 1.1-6.1L3 9.9 9 9l3-6Z",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
};

const SECTIONS = [
  { items: [
    { label: "Home", icon: "home" },
    { label: "Projects", icon: "layers" },
    { label: "Inbox", icon: "inbox" },
  ] },
  { title: "workspace", items: [
    { label: "Favorites", icon: "star" },
    { label: "Settings", icon: "settings" },
  ] },
];

function Icon({ path }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0">
      <path d={path} />
    </svg>
  );
}

export default function Sidebar({ brand = "neat", sections = SECTIONS, defaultActive = "Home" }) {
  const [active, setActive] = useState(defaultActive);

  return (
    <aside className="flex h-full w-56 flex-col rounded-2xl border border-black bg-white shadow-[3px_3px_0_0_#000]">
      <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3 font-bold">
        <span className="h-3.5 w-3.5 rounded-full bg-black" />
        {brand}
      </div>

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
                      onClick={() => setActive(item.label)}
                      className={
                        "relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm " +
                        (isActive ? "font-medium text-black" : "text-neutral-400 hover:text-neutral-700")
                      }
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

      <div className="flex items-center gap-2 border-t border-black/10 px-4 py-3">
        <span className="h-6 w-6 rounded-full bg-neutral-200" />
        <div className="leading-tight">
          <p className="text-xs font-medium">houda</p>
          <p className="text-[10px] text-neutral-400">free plan</p>
        </div>
      </div>
    </aside>
  );
}`;

export const REGISTRY: Record<string, ComponentEntry> = {
  navbar: {
    slug: "navbar",
    name: "Navbar",
    description: "a floating nav that marks the active page by hand.",
    preview: (
      <div className="w-full max-w-[460px]">
        <Navbar />
      </div>
    ),
    files: [
      { name: "Navbar.tsx", code: NAVBAR_CODE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  sidebar: {
    slug: "sidebar",
    name: "Sidebar",
    description: "a vertical nav with sections and a hand-drawn active mark.",
    preview: (
      <div className="h-[340px]">
        <Sidebar />
      </div>
    ),
    files: [
      { name: "Sidebar.tsx", code: SIDEBAR_CODE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
};

import Breadcrumbs from "@/components/neat/Breadcrumbs";
import Button from "@/components/neat/Button";
import Card from "@/components/neat/Card";
import Navbar from "@/components/neat/Navbar";
import Sidebar from "@/components/neat/Sidebar";
import type { CodeFile } from "./CodeBlock";
import {
  InputDemo,
  ModalDemo,
  SelectorDemo,
  SliderDemo,
  TabsDemo,
  TextareaDemo,
  ToastDemo,
  ToggleDemo,
} from "./previews";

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

// The motion Toast and Modal rely on. Import it once at your app root
// (e.g. in layout.tsx) so it isn't a mystery dependency.
const NEAT_CSS = `@keyframes neat-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes neat-pop-in {
  from { opacity: 0; transform: translateY(8px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.neat-fade-in {
  animation: neat-fade-in 0.18s ease-out both;
}

.neat-pop-in {
  animation: neat-pop-in 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* respect the folks who asked for less movement */
@media (prefers-reduced-motion: reduce) {
  .neat-fade-in,
  .neat-pop-in {
    animation: none;
  }
}`;

const CARD_CODE = `import Scribble from "./Scribble";

export default function Card({
  tag,
  title,
  description,
  media,
  action,
  href = "#",
  className = "",
}) {
  return (
    <article className={"@container w-full " + className}>
      <div className="flex flex-col gap-4 rounded-2xl border border-black bg-white p-4 shadow-[3px_3px_0_0_#000] transition-transform hover:-translate-y-0.5 @sm:flex-row @sm:items-start">
        {/* side-by-side, the media stays a true square and the card grows around it */}
        {media && (
          <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-xl border border-black bg-[#F5F1E8] text-4xl @sm:aspect-square @sm:h-auto @sm:w-36">
            {media}
          </div>
        )}

        <div className="flex flex-col items-start gap-1.5">
          {tag && (
            <span className="relative px-2 py-0.5 text-[11px] font-medium">
              <Scribble className="text-black" strokeWidth={1.5} />
              <span className="relative">{tag}</span>
            </span>
          )}
          <h3 className="text-lg font-bold leading-tight">{title}</h3>
          <p className="text-sm leading-snug text-neutral-500">{description}</p>
          {action && (
            <a
              href={href}
              className="mt-2 inline-block rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white transition-transform hover:-rotate-2"
            >
              {action}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}`;

const TOAST_CODE = `"use client";

import { useEffect } from "react";

const VARIANTS = {
  note: { mark: "i", chip: "bg-white" },
  win: { mark: "✓", chip: "bg-[#B9F6CA]" },
  oops: { mark: "!", chip: "bg-[#FFAB91]" },
};

export function Toast({ variant = "note", title, description, onClose, duration }) {
  // auto-dismiss after \`duration\` ms; omit to keep it up until closed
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
      className="neat-pop-in pointer-events-auto flex w-full items-start gap-3 rounded-2xl border border-black bg-white p-3 shadow-[3px_3px_0_0_#000]"
    >
      <span
        aria-hidden="true"
        className={
          "mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black text-xs font-bold " + chip
        }
      >
        {mark}
      </span>

      <div className="flex-1 leading-tight">
        <p className="text-sm font-bold">{title}</p>
        {description && <p className="mt-0.5 text-xs text-neutral-500">{description}</p>}
      </div>

      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss"
          className="-mr-1 -mt-1 shrink-0 rounded-full p-1 text-neutral-400 hover:text-black"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

const PLACEMENT = {
  "bottom-right": "bottom-4 left-4 right-4 sm:left-auto sm:items-end",
  "top-right": "top-4 left-4 right-4 sm:left-auto sm:items-end",
  "top-center": "top-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2",
};

// Pins a column of toasts to a corner — mount once near your app root.
// Full-width on mobile, corner-hugging from sm up.
export function ToastStack({ children, position = "bottom-right" }) {
  return (
    <div
      className={
        "pointer-events-none fixed z-50 flex flex-col gap-2 sm:w-full sm:max-w-sm " + PLACEMENT[position]
      }
    >
      {children}
    </div>
  );
}

export default Toast;`;

const TOAST_USAGE = `"use client";

import { useState } from "react";
import { Toast, ToastStack } from "./Toast";

let id = 0;

export default function Example() {
  const [toasts, setToasts] = useState([]);

  function push(variant, title, description) {
    setToasts((list) => [...list, { id: id++, variant, title, description }]);
  }

  return (
    <>
      <button onClick={() => push("win", "nice", "copied to your clipboard.")}>
        copy
      </button>

      <ToastStack position="bottom-right">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            variant={t.variant}
            title={t.title}
            description={t.description}
            duration={4000}
            onClose={() => setToasts((list) => list.filter((x) => x.id !== t.id))}
          />
        ))}
      </ToastStack>
    </>
  );
}`;

const MODAL_CODE = `"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

// false on the server / during hydration, true once mounted — keeps the portal
// SSR-safe without a setState-in-effect.
const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export default function Modal({ open, onClose, ...rest }) {
  const isClient = useIsClient();
  if (!open || !isClient) return null;
  // The panel mounts only while open, so its effects run on open / clean up on close.
  return createPortal(<ModalPanel onClose={onClose} {...rest} />, document.body);
}

function ModalPanel({ onClose, title, description, children, actions }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => panelRef.current?.focus());

    function onKeyDown(e) {
      // only the topmost dialog reacts, so nesting behaves
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs[dialogs.length - 1] !== panelRef.current) return;

      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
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
      className="neat-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="neat-pop-in flex w-full max-w-md flex-col rounded-2xl border border-black bg-white p-5 shadow-[6px_6px_0_0_#000] outline-none"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold leading-tight">{title}</h2>
            {description && (
              <p className="mt-1 text-sm leading-snug text-neutral-500">{description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 -mt-1 shrink-0 rounded-full p-1 text-neutral-400 hover:text-black"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {children && <div className="mt-4 text-sm">{children}</div>}
        {actions && <div className="mt-5 flex flex-wrap justify-end gap-2">{actions}</div>}
      </div>
    </div>
  );
}`;

const MODAL_USAGE = `"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>open modal</button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="delete this folder?"
        description="it goes to the trash, where the raccoons live. this can't be undone."
        actions={
          <>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full border border-black px-4 py-1.5 text-sm font-medium hover:bg-neutral-100"
            >
              never mind
            </button>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white hover:-rotate-2"
            >
              do it
            </button>
          </>
        }
      />
    </>
  );
}`;

const BUTTON_CODE = `const VARIANTS = {
  solid:
    "border border-black bg-black text-white shadow-[3px_3px_0_0_#000] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_0_#000]",
  outline:
    "border border-black bg-white text-black shadow-[3px_3px_0_0_#000] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_0_#000]",
  ghost:
    "border border-transparent text-neutral-500 hover:border-black hover:text-black",
};

const SIZES = {
  sm: "px-3 py-1 text-xs",
  md: "px-4 py-1.5 text-sm",
  lg: "px-5 py-2 text-base",
};

// The shadow collapses on press, so it reads as physically pushed.
export default function Button({ variant = "solid", size = "md", className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 ease-out disabled:pointer-events-none disabled:opacity-40 " +
        VARIANTS[variant] + " " + SIZES[size] + " " + className
      }
      {...props}
    />
  );
}`;

const TOGGLE_CODE = `"use client";

// Controlled on purpose: the parent owns the truth, so the switch can't drift
// from whatever it's actually toggling.
export default function Toggle({
  checked,
  onChange,
  label,
  hideLabel = false,
  disabled = false,
}) {
  return (
    <label
      className={"inline-flex items-center gap-2.5 " + (disabled ? "opacity-40" : "cursor-pointer")}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={hideLabel ? label : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={
          "relative h-7 w-12 shrink-0 rounded-full border border-black transition-colors duration-150 ease-out " +
          (checked ? "bg-black" : "bg-white")
        }
      >
        <span
          className={
            "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-black transition-all duration-150 ease-out " +
            (checked ? "left-[calc(100%-1.375rem)] bg-white" : "left-0.5 bg-black")
          }
        />
      </button>
      {!hideLabel && <span className="text-sm">{label}</span>}
    </label>
  );
}`;

const SLIDER_CODE = `"use client";

import { useId } from "react";

// A real <input type="range"> underneath — keyboard, arrow keys, and screen
// readers all come free. We only repaint it.
const THUMB =
  "[&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none " +
  "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-black " +
  "[&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[2px_2px_0_0_#000] " +
  "[&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:active:scale-95 " +
  "[&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:appearance-none " +
  "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-black " +
  "[&::-moz-range-thumb]:bg-white";

export default function Slider({
  value,
  onChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  hideLabel = false,
  showValue = true,
  disabled = false,
}) {
  const id = useId();
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;

  return (
    <div className={"w-full " + (disabled ? "opacity-40" : "")}>
      {(!hideLabel || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3">
          {!hideLabel && (
            <label htmlFor={id} className="text-sm">
              {label}
            </label>
          )}
          {showValue && (
            <span className="rounded-full border border-black px-2 py-0.5 text-xs font-medium tabular-nums">
              {value}
            </span>
          )}
        </div>
      )}

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={hideLabel ? label : undefined}
        onChange={(e) => onChange(Number(e.target.value))}
        // the filled part of the track, painted to wherever the thumb is
        style={{ background: "linear-gradient(to right, #000 " + pct + "%, #fff " + pct + "%)" }}
        className={"h-2 w-full cursor-pointer appearance-none rounded-full border border-black disabled:cursor-not-allowed " + THUMB}
      />
    </div>
  );
}`;

const TOGGLE_USAGE = `"use client";

import { useState } from "react";
import Toggle from "./Toggle";

export default function Example() {
  const [spin, setSpin] = useState(true);

  return <Toggle checked={spin} onChange={setSpin} label="keep the CD spinning" />;
}`;

const SLIDER_USAGE = `"use client";

import { useState } from "react";
import Slider from "./Slider";

export default function Example() {
  const [volume, setVolume] = useState(70);

  return <Slider value={volume} onChange={setVolume} label="volume" />;
}`;

const INPUT_CODE = `"use client";

import { useId } from "react";

// The shadow only lands on focus, so a form at rest stays quiet and the
// focused field is unmistakable.
export default function Input({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  type = "text",
  required = false,
  disabled = false,
}) {
  const noteId = useId();
  const note = error ?? hint;

  return (
    <label className={"flex w-full flex-col gap-1.5 " + (disabled ? "opacity-40" : "")}>
      <span className="text-sm font-medium">
        {label}
        {required && <span className="text-neutral-400"> *</span>}
      </span>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={note ? noteId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={
          "w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition-shadow duration-150 ease-out placeholder:text-neutral-400 disabled:cursor-not-allowed " +
          (error
            ? "border-[#C0392B] focus:shadow-[3px_3px_0_0_#C0392B]"
            : "border-black focus:shadow-[3px_3px_0_0_#000]")
        }
      />

      {note && (
        <span id={noteId} className={"text-xs " + (error ? "text-[#C0392B]" : "text-neutral-500")}>
          {note}
        </span>
      )}
    </label>
  );
}`;

const TEXTAREA_CODE = `"use client";

import { useId } from "react";

export default function Textarea({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  rows = 4,
  maxLength,
  required = false,
  disabled = false,
}) {
  const noteId = useId();
  const note = error ?? hint;
  const over = maxLength !== undefined && value.length > maxLength * 0.9;

  return (
    <label className={"flex w-full flex-col gap-1.5 " + (disabled ? "opacity-40" : "")}>
      <span className="text-sm font-medium">
        {label}
        {required && <span className="text-neutral-400"> *</span>}
      </span>

      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={note ? noteId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={
          "w-full resize-y rounded-2xl border bg-white px-3 py-2 text-sm outline-none transition-shadow duration-150 ease-out placeholder:text-neutral-400 disabled:cursor-not-allowed " +
          (error
            ? "border-[#C0392B] focus:shadow-[3px_3px_0_0_#C0392B]"
            : "border-black focus:shadow-[3px_3px_0_0_#000]")
        }
      />

      {(note || maxLength !== undefined) && (
        <span className="flex items-baseline justify-between gap-3">
          {note ? (
            <span id={noteId} className={"text-xs " + (error ? "text-[#C0392B]" : "text-neutral-500")}>
              {note}
            </span>
          ) : (
            <span />
          )}
          {maxLength !== undefined && (
            <span
              className={
                "shrink-0 text-xs tabular-nums " +
                (over ? "font-medium text-black" : "text-neutral-400")
              }
            >
              {value.length}/{maxLength}
            </span>
          )}
        </span>
      )}
    </label>
  );
}`;

const SELECTOR_CODE = `"use client";

import { useId } from "react";

// A real <select> underneath, only repainted — so it keeps keyboard support
// and the native wheel on phones, which a div-built dropdown loses.
export default function Selector({
  label,
  value,
  onChange,
  options,
  placeholder = "pick one",
  hint,
  error,
  required = false,
  disabled = false,
}) {
  const noteId = useId();
  const note = error ?? hint;

  return (
    <label className={"flex w-full flex-col gap-1.5 " + (disabled ? "opacity-40" : "")}>
      <span className="text-sm font-medium">
        {label}
        {required && <span className="text-neutral-400"> *</span>}
      </span>

      <span className="relative block">
        <select
          value={value}
          required={required}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={note ? noteId : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={
            "w-full cursor-pointer appearance-none rounded-xl border bg-white py-2 pl-3 pr-9 text-sm outline-none transition-shadow duration-150 ease-out disabled:cursor-not-allowed " +
            (value === "" ? "text-neutral-400 " : "text-black ") +
            (error
              ? "border-[#C0392B] focus:shadow-[3px_3px_0_0_#C0392B]"
              : "border-black focus:shadow-[3px_3px_0_0_#000]")
          }
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* lucide/chevron-down — ours, since appearance-none drops the native one */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>

      {note && (
        <span id={noteId} className={"text-xs " + (error ? "text-[#C0392B]" : "text-neutral-500")}>
          {note}
        </span>
      )}
    </label>
  );
}`;

const INPUT_USAGE = `"use client";

import { useState } from "react";
import Input from "./Input";

export default function Example() {
  const [name, setName] = useState("");

  return (
    <Input
      label="your name"
      value={name}
      onChange={setName}
      placeholder="houda"
      hint="the one people call you."
      required
    />
  );
}`;

const TEXTAREA_USAGE = `"use client";

import { useState } from "react";
import Textarea from "./Textarea";

export default function Example() {
  const [note, setNote] = useState("");

  return (
    <Textarea
      label="leave a note"
      value={note}
      onChange={setNote}
      placeholder="say something neat…"
      maxLength={140}
    />
  );
}`;

const SELECTOR_USAGE = `"use client";

import { useState } from "react";
import Selector from "./Selector";

const OPTIONS = [
  { value: "positioners", label: "positioners" },
  { value: "servers", label: "servers" },
  { value: "activators", label: "activators" },
];

export default function Example() {
  const [pack, setPack] = useState("");

  return (
    <Selector
      label="which folder?"
      value={pack}
      onChange={setPack}
      options={OPTIONS}
      placeholder="pick one"
    />
  );
}`;

const BREADCRUMBS_CODE = `import { Fragment } from "react";
import Scribble from "./Scribble";

// lucide/chevron-right
function Separator() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      className="shrink-0 text-neutral-300">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

// The last crumb is where you are — it wears the Scribble and isn't a link.
// In a narrow container the middle crumbs fold into an ellipsis.
export default function Breadcrumbs({ items, className = "" }) {
  const last = items.length - 1;

  return (
    <nav
      aria-label="Breadcrumb"
      // if the trail still doesn't fit once folded, it scrolls rather than
      // bleeding out of whatever it's sitting in
      className={
        "@container w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " + className
      }
    >
      <ol className="flex w-max items-center gap-1 text-sm">
        {items.map((item, i) => {
          const isLast = i === last;
          const isMiddle = i > 0 && !isLast;

          return (
            <Fragment key={item.label + i}>
              <li className={"items-center gap-1 " + (isMiddle ? "hidden @sm:flex" : "flex")}>
                {i > 0 && <Separator />}

                {isLast ? (
                  <span aria-current="page" className="relative whitespace-nowrap px-2 py-0.5 font-medium">
                    <Scribble className="text-black" strokeWidth={1.5} />
                    <span className="relative">{item.label}</span>
                  </span>
                ) : (
                  <a
                    href={item.href ?? "#"}
                    className="whitespace-nowrap rounded-full px-2 py-0.5 text-neutral-500 transition-colors hover:text-black"
                  >
                    {item.label}
                  </a>
                )}
              </li>

              {i === 0 && items.length > 2 && (
                <li className="flex items-center gap-1 @sm:hidden">
                  <Separator />
                  <span className="px-1 text-neutral-400">…</span>
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}`;

const TABS_CODE = `"use client";

import { useRef } from "react";
import Scribble from "./Scribble";

// Arrows move between tabs, Home/End jump to the ends, and only the selected
// tab is in the tab order (roving tabindex) so Tab takes you into the panel.
export default function Tabs({ items, value, onChange, label, className = "" }) {
  const listRef = useRef(null);

  function focusTab(index) {
    const tabs = listRef.current?.querySelectorAll('[role="tab"]');
    tabs?.[index]?.focus();
    const next = items[index];
    if (next) onChange(next.value);
  }

  function onKeyDown(e) {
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
      className={"flex flex-wrap items-center gap-1 " + className}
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
            className={
              "relative rounded-full px-4 py-1.5 text-sm transition-colors duration-150 ease-out " +
              (selected ? "font-medium text-black" : "text-neutral-400 hover:text-neutral-700")
            }
          >
            {selected && <Scribble className="text-black" />}
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}`;

const BREADCRUMBS_USAGE = `import Breadcrumbs from "./Breadcrumbs";

export default function Example() {
  return (
    <Breadcrumbs
      items={[
        { label: "neatUI", href: "/" },
        { label: "positioners", href: "/positioners" },
        { label: "Breadcrumbs" },
      ]}
    />
  );
}`;

const TABS_USAGE = `"use client";

import { useState } from "react";
import Tabs from "./Tabs";

const ITEMS = [
  { value: "preview", label: "preview" },
  { value: "code", label: "code" },
];

export default function Example() {
  const [tab, setTab] = useState("preview");

  return (
    <>
      <Tabs items={ITEMS} value={tab} onChange={setTab} label="demo tabs" />
      <div role="tabpanel">{tab === "preview" ? "the thing itself." : "the letters."}</div>
    </>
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
  card: {
    slug: "card",
    name: "Card",
    description: "a content card that hand-circles its own label.",
    preview: (
      <div className="w-full max-w-[420px]">
        <Card
          tag="new"
          title="the CD still spins"
          description="a little block of content with a picture, a point, and a way out."
          media="💿"
          action="take it"
        />
      </div>
    ),
    files: [
      { name: "Card.tsx", code: CARD_CODE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  toast: {
    slug: "toast",
    name: "Toast",
    description: "a small note that pops in, says its piece, and leaves.",
    preview: <ToastDemo />,
    files: [
      { name: "Toast.tsx", code: TOAST_CODE },
      { name: "Example.tsx", code: TOAST_USAGE },
      { name: "neat.css", code: NEAT_CSS },
    ],
  },
  modal: {
    slug: "modal",
    name: "Modal",
    description: "a dialog that traps focus and asks you to mean it.",
    preview: <ModalDemo />,
    files: [
      { name: "Modal.tsx", code: MODAL_CODE },
      { name: "Example.tsx", code: MODAL_USAGE },
      { name: "neat.css", code: NEAT_CSS },
    ],
  },
  button: {
    slug: "button",
    name: "Button",
    description: "a button that gets pushed, not just tinted.",
    preview: (
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button>get started</Button>
          <Button variant="outline">maybe later</Button>
          <Button variant="ghost">nah</Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="sm">small</Button>
          <Button size="md">medium</Button>
          <Button size="lg">large</Button>
          <Button disabled>disabled</Button>
        </div>
      </div>
    ),
    files: [{ name: "Button.tsx", code: BUTTON_CODE }],
  },
  toggle: {
    slug: "toggle",
    name: "Toggle",
    description: "a switch that flips, with the knob you'd expect.",
    preview: <ToggleDemo />,
    files: [
      { name: "Toggle.tsx", code: TOGGLE_CODE },
      { name: "Example.tsx", code: TOGGLE_USAGE },
    ],
  },
  slider: {
    slug: "slider",
    name: "Slider",
    description: "a range you drag, repainted over a real input.",
    preview: <SliderDemo />,
    files: [
      { name: "Slider.tsx", code: SLIDER_CODE },
      { name: "Example.tsx", code: SLIDER_USAGE },
    ],
  },
  input: {
    slug: "input",
    name: "Input",
    description: "a field that stays quiet until you're in it.",
    preview: <InputDemo />,
    files: [
      { name: "Input.tsx", code: INPUT_CODE },
      { name: "Example.tsx", code: INPUT_USAGE },
    ],
  },
  textarea: {
    slug: "textarea",
    name: "Textarea",
    description: "the long-form cousin, counting as you go.",
    preview: <TextareaDemo />,
    files: [
      { name: "Textarea.tsx", code: TEXTAREA_CODE },
      { name: "Example.tsx", code: TEXTAREA_USAGE },
    ],
  },
  selector: {
    slug: "selector",
    name: "Selector",
    description: "pick one — a real select, repainted.",
    preview: <SelectorDemo />,
    files: [
      { name: "Selector.tsx", code: SELECTOR_CODE },
      { name: "Example.tsx", code: SELECTOR_USAGE },
    ],
  },
  breadcrumbs: {
    slug: "breadcrumbs",
    name: "Breadcrumbs",
    description: "the trail behind you, with an X on where you are.",
    preview: (
      <div className="w-full max-w-[420px]">
        <Breadcrumbs
          items={[
            { label: "neatUI", href: "#" },
            { label: "positioners", href: "#" },
            { label: "Breadcrumbs" },
          ]}
        />
      </div>
    ),
    files: [
      { name: "Breadcrumbs.tsx", code: BREADCRUMBS_CODE },
      { name: "Example.tsx", code: BREADCRUMBS_USAGE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  tabs: {
    slug: "tabs",
    name: "Tabs",
    description: "one view at a time — arrows work, as they should.",
    preview: <TabsDemo />,
    files: [
      { name: "Tabs.tsx", code: TABS_CODE },
      { name: "Example.tsx", code: TABS_USAGE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
};

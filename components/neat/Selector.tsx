"use client";

import { useId } from "react";

export type SelectorOption = { value: string; label: string };

export type SelectorProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectorOption[];
  /** the empty state — shown until something is picked */
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
};

/**
 * Pick one. A real <select> underneath, only repainted — so it keeps keyboard
 * support and the native wheel on phones, which a div-built dropdown loses.
 */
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
}: SelectorProps) {
  const noteId = useId();
  const note = error ?? hint;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-40" : ""}`}>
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
          className={`w-full cursor-pointer appearance-none rounded-xl border bg-white py-2 pl-3 pr-9 text-sm outline-none transition-shadow duration-150 ease-out disabled:cursor-not-allowed ${
            value === "" ? "text-neutral-400" : "text-black"
          } ${
            error
              ? "border-[#C0392B] focus:shadow-[3px_3px_0_0_#C0392B]"
              : "border-black focus:shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
          }`}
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
        <span
          id={noteId}
          className={`text-xs ${error ? "text-[#C0392B]" : "text-neutral-500"}`}
        >
          {note}
        </span>
      )}
    </label>
  );
}

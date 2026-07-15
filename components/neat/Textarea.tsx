"use client";

import { useId } from "react";

export type TextareaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  rows?: number;
  /** shows a live count, and stops typing at the limit */
  maxLength?: number;
  required?: boolean;
  disabled?: boolean;
};

/** The long-form cousin of Input. Grows by drag, counts if you ask it to. */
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
}: TextareaProps) {
  const noteId = useId();
  const note = error ?? hint;
  const over = maxLength !== undefined && value.length > maxLength * 0.9;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-40" : ""}`}>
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
        className={`w-full resize-y rounded-2xl border bg-white px-3 py-2 text-sm outline-none transition-shadow duration-150 ease-out placeholder:text-neutral-400 disabled:cursor-not-allowed ${
          error
            ? "border-[#C0392B] focus:shadow-[3px_3px_0_0_#C0392B]"
            : "border-black focus:shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
        }`}
      />

      {(note || maxLength !== undefined) && (
        <span className="flex items-baseline justify-between gap-3">
          {note ? (
            <span
              id={noteId}
              className={`text-xs ${error ? "text-[#C0392B]" : "text-neutral-500"}`}
            >
              {note}
            </span>
          ) : (
            <span />
          )}
          {maxLength !== undefined && (
            <span
              className={`shrink-0 text-xs tabular-nums ${
                over ? "font-medium text-black" : "text-neutral-400"
              }`}
            >
              {value.length}/{maxLength}
            </span>
          )}
        </span>
      )}
    </label>
  );
}

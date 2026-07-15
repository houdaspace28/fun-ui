"use client";

import { useId } from "react";

export type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** a quiet note under the field */
  hint?: string;
  /** an error replaces the hint and repaints the border */
  error?: string;
  type?: "text" | "email" | "password" | "search" | "url" | "tel";
  required?: boolean;
  disabled?: boolean;
};

/**
 * A single-line field. The shadow only lands on focus, so a form at rest stays
 * quiet and the focused field is unmistakable.
 */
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
}: InputProps) {
  const noteId = useId();
  const note = error ?? hint;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-40" : ""}`}>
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
        className={`w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition-shadow duration-150 ease-out placeholder:text-neutral-400 disabled:cursor-not-allowed ${
          error
            ? "border-[#C0392B] focus:shadow-[3px_3px_0_0_#C0392B]"
            : "border-black focus:shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
        }`}
      />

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

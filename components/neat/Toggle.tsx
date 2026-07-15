"use client";

export type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** the words beside the switch — always give it some */
  label: string;
  /** hide the label visually but keep it for screen readers */
  hideLabel?: boolean;
  disabled?: boolean;
};

/**
 * A switch. Controlled on purpose: the parent owns the truth, so it can't
 * drift from whatever the toggle is actually toggling.
 */
export default function Toggle({
  checked,
  onChange,
  label,
  hideLabel = false,
  disabled = false,
}: ToggleProps) {
  return (
    <label
      className={`inline-flex items-center gap-2.5 ${
        disabled ? "opacity-40" : "cursor-pointer"
      }`}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={hideLabel ? label : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full border border-black transition-colors duration-150 ease-out ${
          checked ? "bg-black" : "bg-white"
        }`}
      >
        <span
          className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-black transition-all duration-150 ease-out ${
            checked ? "left-[calc(100%-1.375rem)] bg-white" : "left-0.5 bg-black"
          }`}
        />
      </button>
      {!hideLabel && <span className="text-sm">{label}</span>}
    </label>
  );
}

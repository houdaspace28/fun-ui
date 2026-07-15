"use client";

import { useId } from "react";

export type SliderProps = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  hideLabel?: boolean;
  showValue?: boolean;
  disabled?: boolean;
};

// A real <input type="range"> underneath — keyboard, arrow keys, and screen
// readers all come free. We only repaint it.
const THUMB =
  "[&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[2px_2px_0_0_rgba(0,0,0,1)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:active:scale-95 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-black [&::-moz-range-thumb]:bg-white";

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
}: SliderProps) {
  const id = useId();
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;

  return (
    <div className={`w-full ${disabled ? "opacity-40" : ""}`}>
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
        style={{
          background: `linear-gradient(to right, #000 ${pct}%, #fff ${pct}%)`,
        }}
        className={`h-2 w-full cursor-pointer appearance-none rounded-full border border-black disabled:cursor-not-allowed ${THUMB}`}
      />
    </div>
  );
}

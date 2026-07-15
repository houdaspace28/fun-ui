/**
 * Scribble — the hand-drawn marker outline that marks "active" across neatUI.
 *
 * It stretches to fill its positioned parent (drop it in as an absolute layer)
 * and keeps a crisp, even stroke at any size via `vector-effect`. The path is
 * deliberately a little wobbly + rotated so it reads as drawn-by-hand, not CSS.
 */
export default function Scribble({
  className = "",
  strokeWidth = 2,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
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
}

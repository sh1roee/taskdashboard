// =============================================================================
// /src/components/ProgressRing.tsx
// Animated SVG circular progress ring for the sticky summary header.
// Uses strokeDasharray/strokeDashoffset technique with a CSS transition
// for smooth live updates as tasks are toggled complete.
// =============================================================================

import { ProgressRingProps } from "@/types";

// -----------------------------------------------------------------------------
// Ring geometry constants
// viewBox is 128×128, center at (64,64), radius 54, strokeWidth 8.
// Circumference = 2π × 54 ≈ 339.3px
// -----------------------------------------------------------------------------
const RADIUS = 54;
const STROKE_WIDTH = 8;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // 339.292...

/**
 * ProgressRing
 *
 * Renders a warm-amber SVG ring that animates from 0 → current percentage
 * every time `percentage` changes. The center displays completed / total.
 *
 * The ring track is stone-200, the progress arc is warm amber (#D97706).
 * transform="rotate(-90)" starts the arc at 12 o'clock.
 */
export function ProgressRing({
  percentage,
  total,
  completed,
}: ProgressRingProps): JSX.Element {
  // Clamp percentage 0–100
  const pct = Math.min(100, Math.max(0, percentage));
  const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;

  return (
    <div className="relative flex-shrink-0" aria-hidden="true">
      <svg
        width="128"
        height="128"
        viewBox="0 0 128 128"
        fill="none"
        role="img"
        aria-label={`${pct}% complete`}
      >
        {/* ── Track: full ring in stone-200 ──────────────────────────────── */}
        <circle
          cx="64"
          cy="64"
          r={RADIUS}
          stroke="#E7E5E4"
          strokeWidth={STROKE_WIDTH}
          fill="none"
        />

        {/* ── Progress arc: warm amber, animated via transition ───────────── */}
        <circle
          cx="64"
          cy="64"
          r={RADIUS}
          stroke="#D97706"
          strokeWidth={STROKE_WIDTH}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 64 64)"
          style={{
            transition: "stroke-dashoffset 700ms cubic-bezier(0.4,0,0.2,1)",
          }}
        />

        {/* ── Center label: completed / total ─────────────────────────────── */}
        <text
          x="64"
          y="57"
          textAnchor="middle"
          dominantBaseline="middle"
          className="font-serif"
          style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "22px",
            fontWeight: "600",
            fill: "#1C1917",
          }}
        >
          {completed}
        </text>
        <text
          x="64"
          y="76"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontSize: "11px",
            fill: "#78716C",
            letterSpacing: "0.05em",
          }}
        >
          of {total}
        </text>
      </svg>
    </div>
  );
}

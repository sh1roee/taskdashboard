// =============================================================================
// /src/components/EmptyState.tsx
// Mochi TaskBoard — Empty State (Craft aesthetic)
// Shown when no tasks match the active status + priority filters.
// Uses a minimal, paper-like illustration approach — no harsh colors.
// =============================================================================

import { EmptyStateProps } from "@/types";

/**
 * EmptyState
 *
 * Centered, friendly message with a soft document illustration.
 * Uses muted ink-on-paper typography — no harsh gray boxes.
 */
export function EmptyState({ message }: EmptyStateProps): JSX.Element {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      role="status"
      aria-live="polite"
    >
      {/* Illustration — minimal SVG paper stack */}
      <svg
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
        className="mb-5 opacity-30"
      >
        {/* Back page */}
        <rect
          x="14" y="18" width="44" height="36"
          rx="4" fill="#D6D3D1"
          transform="rotate(-4 14 18)"
        />
        {/* Front page */}
        <rect
          x="16" y="14" width="40" height="34"
          rx="4" fill="#E7E5E4"
        />
        {/* Lines on page */}
        <line x1="23" y1="24" x2="49" y2="24" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
        <line x1="23" y1="30" x2="49" y2="30" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
        <line x1="23" y1="36" x2="38" y2="36" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <p className="font-serif text-lg font-medium text-stone-500">
        Nothing here
      </p>
      <p className="mt-1.5 text-sm text-stone-400">{message}</p>
    </div>
  );
}

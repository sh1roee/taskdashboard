// =============================================================================
// /src/components/LoadingSkeleton.tsx
// Mochi TaskBoard — Loading skeleton grid container
// Renders `count` SkeletonCards in a 2-col responsive grid (matching
// the TaskList layout) while data is being "fetched".
// =============================================================================

import { LoadingSkeletonProps } from "@/types";
import { SkeletonCard } from "@/components/SkeletonCard";

/**
 * LoadingSkeleton
 *
 * Wraps multiple SkeletonCard instances in the same 2-col grid used by
 * TaskList. The outer div has aria-busy="true" and aria-live="polite"
 * so screen readers announce when loading completes.
 *
 * @param count - Number of skeleton cards to render (default: 6)
 */
export function LoadingSkeleton({ count }: LoadingSkeletonProps): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading tasks…"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

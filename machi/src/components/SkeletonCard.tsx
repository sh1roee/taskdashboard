// =============================================================================
// /src/components/SkeletonCard.tsx
// Mochi TaskBoard — Single skeleton placeholder card
// Shape matches the new TaskCard layout: checkbox + title block + desc
// lines + badge row. Uses animate-pulse on stone-100 blocks.
// =============================================================================

/**
 * SkeletonCard
 *
 * Pulsing placeholder that mirrors the 3-row TaskCard layout.
 * No props — shape is fixed to match TaskCard proportions.
 * aria-hidden="true" because LoadingSkeleton owns the aria-busy label.
 */
export function SkeletonCard(): JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-3 rounded-[14px] border border-stone-100 bg-white p-5"
    >
      {/* Row 1: checkbox circle + title line + avatar circle */}
      <div className="flex items-start gap-3">
        <div className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 animate-pulse rounded-[5px] bg-stone-100" />
        <div className="flex-1">
          <div className="h-4 w-3/4 animate-pulse rounded-full bg-stone-100" />
        </div>
        <div className="h-8 w-8 flex-shrink-0 animate-pulse rounded-full bg-stone-100" />
      </div>

      {/* Row 2: description lines */}
      <div className="space-y-2 pl-[30px]">
        <div className="h-3 w-full animate-pulse rounded-full bg-stone-100" />
        <div className="h-3 w-4/5 animate-pulse rounded-full bg-stone-100" />
      </div>

      {/* Row 3: badge row */}
      <div className="flex items-center gap-2 pl-[30px]">
        <div className="h-5 w-28 animate-pulse rounded-full bg-stone-100" />
        <div className="flex-1" />
        <div className="h-5 w-16 animate-pulse rounded-full bg-stone-100" />
        <div className="h-5 w-16 animate-pulse rounded-full bg-stone-100" />
      </div>
    </div>
  );
}

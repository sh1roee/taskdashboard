import Image from "next/image";
import machiLogo from "@/assets/machi.jpg";
import { SummaryHeaderProps } from "@/types";
import { ProgressRing } from "@/components/ProgressRing";

/**
 * SummaryHeader
 *
 * Sticky header that anchors to the top of the page. Shows:
 *   - Left: logo image + app wordmark + motivational sub-label
 *   - Center/Right: completion % + stat counts
 *   - Far right: animated SVG progress ring
 *
 * Background: warm canvas (#FAF9F6) with a hairline bottom border.
 * No box-shadow — border-only depth per Craft design constraint.
 */
export function SummaryHeader({
  totalTasks,
  completedTasks,
  remainingTasks,
}: SummaryHeaderProps): JSX.Element {
  // ANNOTATION 1: Calculates the completion percentage, preventing division by zero when task list is empty.
  const percentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    // ANNOTATION 2: The sticky container anchors the header to the top of the page as the user scrolls, using a backdrop blur and glassmorphism.
    <header
      className="sticky top-0 z-30 border-b border-stone-200 bg-[#FAF9F6]/95 backdrop-blur-sm"
      aria-label="Task progress summary"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-4 md:px-8">

        {/* ── Left: logo image + wordmark + motivational label ──────────── */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* ANNOTATION 3: Renders the custom Machi logo image using Next.js Image optimization, styled with a rounded border matching the craft theme. */}
          <div className="relative h-9 w-9 overflow-hidden rounded-[8px] border border-stone-200">
            <Image
              src={machiLogo}
              alt="Machi Logo"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="min-w-0">
            {/* ANNOTATION 4: Renders the dashboard's main editorial title (H1) using the elegant serif font. */}
            <h1 className="font-serif text-xl font-semibold leading-tight text-stone-900 md:text-2xl">
              Mochi
            </h1>
            {/* ANNOTATION 5: Displays the subtitle describing the purpose of the app to provide semantic context. */}
            <p className="mt-0.5 text-sm text-stone-500">Task Dashboard app</p>
          </div>
        </div>

        {/* ── Center: stat counters ──────────────────────────────────────── */}
        <div
          className="hidden items-center gap-6 sm:flex"
          aria-label="Task statistics"
        >
          {/* Total */}
          <div className="text-center">
            <p className="font-serif text-2xl font-semibold text-stone-900">
              {totalTasks}
            </p>
            <p className="text-xs text-stone-400">Total</p>
          </div>

          <div className="h-8 w-px bg-stone-200" aria-hidden="true" />

          {/* Completed */}
          <div className="text-center">
            <p className="font-serif text-2xl font-semibold text-teal-600">
              {completedTasks}
            </p>
            <p className="text-xs text-stone-400">Done</p>
          </div>

          <div className="h-8 w-px bg-stone-200" aria-hidden="true" />

          {/* Remaining */}
          <div className="text-center">
            <p className="font-serif text-2xl font-semibold text-amber-600">
              {remainingTasks}
            </p>
            <p className="text-xs text-stone-400">Remaining</p>
          </div>

          <div className="h-8 w-px bg-stone-200" aria-hidden="true" />

          {/* Percentage */}
          <div className="text-center">
            <p className="font-serif text-2xl font-semibold text-stone-900">
              {percentage}%
            </p>
            <p className="text-xs text-stone-400">Complete</p>
          </div>
        </div>

        {/* ── Right: animated SVG progress ring ─────────────────────────── */}
        <ProgressRing
          percentage={percentage}
          total={totalTasks}
          completed={completedTasks}
        />
      </div>

      {/* Mobile-only: condensed stat row below the ring */}
      <div
        className="flex items-center justify-around border-t border-stone-100 px-4 py-2 sm:hidden"
        aria-label="Task statistics mobile"
      >
        <div className="text-center">
          <p className="font-serif text-lg font-semibold text-stone-900">{totalTasks}</p>
          <p className="text-xs text-stone-400">Total</p>
        </div>
        <div className="text-center">
          <p className="font-serif text-lg font-semibold text-teal-600">{completedTasks}</p>
          <p className="text-xs text-stone-400">Done</p>
        </div>
        <div className="text-center">
          <p className="font-serif text-lg font-semibold text-amber-600">{remainingTasks}</p>
          <p className="text-xs text-stone-400">Left</p>
        </div>
        <div className="text-center">
          <p className="font-serif text-lg font-semibold text-stone-900">{percentage}%</p>
          <p className="text-xs text-stone-400">Done</p>
        </div>
      </div>
    </header>
  );
}

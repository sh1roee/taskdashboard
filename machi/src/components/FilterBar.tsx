// =============================================================================
// /src/components/FilterBar.tsx
// Mochi TaskBoard — Dual Filter Pill Bar
// Two rows of pill tabs: status row (top) + priority row (bottom).
// Active pill: filled stone-900 background / white text.
// Inactive pill: ghost — stone-100 bg / stone-600 text, border stone-200.
// Both rows work simultaneously (AND logic in parent).
// =============================================================================

"use client";

import { FilterBarProps, TaskStatus, PriorityFilter } from "@/types";

// -----------------------------------------------------------------------------
// Config — pill labels & values
// -----------------------------------------------------------------------------

const STATUS_TABS: { label: string; value: TaskStatus }[] = [
  { label: "All",         value: "all"         },
  { label: "To Do",       value: "todo"        },
  { label: "In Progress", value: "in-progress" },
  { label: "Done",        value: "done"        },
];

const PRIORITY_TABS: { label: string; value: PriorityFilter }[] = [
  { label: "All Priority", value: "all"      },
  { label: "Critical",     value: "critical" },
  { label: "High",         value: "high"     },
  { label: "Medium",       value: "medium"   },
  { label: "Low",          value: "low"      },
];

// -----------------------------------------------------------------------------
// Priority dot color map — tiny indicator dot on priority pills
// -----------------------------------------------------------------------------
const PRIORITY_DOT: Record<PriorityFilter, string> = {
  all:      "bg-transparent",
  critical: "bg-red-500",
  high:     "bg-amber-500",
  medium:   "bg-teal-500",
  low:      "bg-stone-400",
};

/**
 * FilterBar
 *
 * Two horizontal rows of pill tabs. Status filter is the primary row;
 * priority filter is the secondary row (slightly smaller pills).
 * Both fire independent callbacks back to the parent (page.tsx).
 *
 * Accessibility: each row is a tablist, each pill is role="tab".
 */
export function FilterBar({
  activeStatus,
  activePriority,
  onStatusChange,
  onPriorityChange,
}: FilterBarProps): JSX.Element {
  return (
    <div className="flex flex-col gap-3">
      {/* ── Row 1: Status filter ───────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Filter by status"
        className="flex flex-wrap gap-2"
      >
        {STATUS_TABS.map((tab) => {
          const isActive = activeStatus === tab.value;
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={isActive}
              onClick={() => onStatusChange(tab.value)}
              className={[
                "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-150",
                "focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-1",
                isActive
                  ? "bg-stone-900 text-white"
                  : "border border-stone-200 bg-stone-100 text-stone-600 hover:border-stone-300 hover:bg-stone-200",
              ].join(" ")}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Row 2: Priority filter ─────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Filter by priority"
        className="flex flex-wrap gap-2"
      >
        {PRIORITY_TABS.map((tab) => {
          const isActive = activePriority === tab.value;
          const dotClass = PRIORITY_DOT[tab.value];
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={isActive}
              onClick={() => onPriorityChange(tab.value)}
              className={[
                "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-150",
                "focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-1",
                isActive
                  ? "bg-stone-800 text-white"
                  : "border border-stone-200 bg-white text-stone-500 hover:border-stone-300 hover:bg-stone-50",
              ].join(" ")}
            >
              {/* Colored dot for non-"all" priority pills */}
              {tab.value !== "all" && (
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${dotClass}`}
                  aria-hidden="true"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

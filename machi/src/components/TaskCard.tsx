// =============================================================================
// /src/components/TaskCard.tsx
// Mochi TaskBoard — Individual Task Card (Craft Aesthetic)
//
// Each card displays:
//   • Animated custom checkbox → transitions task to Done with strikethrough
//   • Task title in editorial serif weight (line-through when done)
//   • 2-line clamp description (muted)
//   • Due date — red "Overdue" badge if past today, gray otherwise
//   • Priority badge — Critical/High/Amber/Medium/Teal/Low/Gray
//   • Assignee initials avatar (colored circle)
//   • Status pill (To Do / In Progress / Done)
//
// Design: white card, hairline 1px stone-200 border, 14px radius.
// No box-shadow — border + bg contrast creates depth (Craft constraint).
// Card hover: translate-y-[-1px] + border-stone-300 transition.
// =============================================================================

"use client";

import { useState } from "react";
import { TaskCardProps, Priority, Status } from "@/types";

// -----------------------------------------------------------------------------
// Helpers — date formatting + overdue detection
// -----------------------------------------------------------------------------

function formatDueDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function isOverdue(isoDate: string, completed: boolean): boolean {
  if (completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${isoDate}T00:00:00`);
  return due < today;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// -----------------------------------------------------------------------------
// Badge config maps
// -----------------------------------------------------------------------------

const PRIORITY_STYLES: Record<
  Priority,
  { bg: string; text: string; label: string; dot: string }
> = {
  critical: {
    bg:    "bg-red-100",
    text:  "text-red-800",
    dot:   "bg-red-500",
    label: "Critical",
  },
  high: {
    bg:    "bg-amber-100",
    text:  "text-amber-800",
    dot:   "bg-amber-500",
    label: "High",
  },
  medium: {
    bg:    "bg-teal-50",
    text:  "text-teal-800",
    dot:   "bg-teal-500",
    label: "Medium",
  },
  low: {
    bg:    "bg-stone-100",
    text:  "text-stone-600",
    dot:   "bg-stone-400",
    label: "Low",
  },
};

const STATUS_STYLES: Record<Status, { bg: string; text: string; label: string }> = {
  "todo": {
    bg:    "bg-stone-100",
    text:  "text-stone-600",
    label: "To Do",
  },
  "in-progress": {
    bg:    "bg-sky-50",
    text:  "text-sky-700",
    label: "In Progress",
  },
  "done": {
    bg:    "bg-emerald-50",
    text:  "text-emerald-700",
    label: "Done",
  },
};

// -----------------------------------------------------------------------------
// TaskCard component
// -----------------------------------------------------------------------------

/**
 * TaskCard
 *
 * Fully stateless except for a local `justChecked` flag used to trigger
 * the CSS strikethrough animation exactly once on completion.
 * Actual state mutation is delegated to the parent via onToggleComplete.
 *
 * Accessibility:
 *   - Native checkbox is sr-only; custom visual is aria-hidden.
 *   - label[htmlFor] provides the click target and aria-label.
 *   - Priority + status badges have explicit text (not color-only).
 */
export function TaskCard({ task, onToggleComplete }: TaskCardProps): JSX.Element {
  const [justChecked, setJustChecked] = useState(false);

  const overdue = isOverdue(task.dueDate, task.completed);
  const priority = PRIORITY_STYLES[task.priority];
  const status   = STATUS_STYLES[task.status];
  const initials = getInitials(task.assignee.name);

  // Derive effective status label — if completed, always show Done
  const effectiveStatus = task.completed
    ? STATUS_STYLES["done"]
    : status;

  function handleToggle(): void {
    if (!task.completed) setJustChecked(true);
    else setJustChecked(false);
    onToggleComplete(task.id);
  }

  return (
    <article
      className={[
        "group relative flex flex-col gap-3 rounded-[14px] border bg-white p-5",
        "transition-all duration-200",
        task.completed
          ? "border-stone-100 opacity-60"
          : "border-stone-200 hover:-translate-y-px hover:border-stone-300",
      ].join(" ")}
    >
      {/* ── Row 1: Checkbox + Title + Assignee avatar ──────────────────────── */}
      <div className="flex items-start gap-3">

        {/* Custom animated checkbox */}
        <div className="mt-0.5 flex-shrink-0">
          <label
            htmlFor={`cb-${task.id}`}
            className="flex cursor-pointer items-center"
            aria-label={
              task.completed
                ? `Mark "${task.title}" as incomplete`
                : `Mark "${task.title}" as complete`
            }
          >
            <input
              id={`cb-${task.id}`}
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="craft-checkbox"
            />
            {/* Visual checkbox box */}
            <span
              aria-hidden="true"
              className={[
                "flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border",
                "transition-all duration-200",
                task.completed
                  ? "border-stone-700 bg-stone-800"
                  : "border-stone-300 bg-white group-hover:border-stone-400",
              ].join(" ")}
            >
              {task.completed && (
                <svg
                  className="h-2.5 w-2.5 animate-[checkPop_200ms_ease_both] text-white"
                  viewBox="0 0 10 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 4l3 3 5-6" />
                </svg>
              )}
            </span>
          </label>
        </div>

        {/* Task title — serif editorial weight */}
        <div className="flex-1 min-w-0">
          <h2
            className={[
              "font-serif text-[15px] font-medium leading-snug",
              task.completed
                ? "text-stone-400 line-through decoration-stone-400"
                : "text-stone-900",
              justChecked && task.completed ? "animate-[strikeFill_200ms_ease_both]" : "",
            ].join(" ")}
          >
            {task.title}
          </h2>
        </div>

        {/* Assignee avatar — colored circle with initials */}
        <div
          className={[
            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
            task.assignee.color,
          ].join(" ")}
          title={task.assignee.name}
          aria-label={`Assigned to ${task.assignee.name}`}
        >
          {initials}
        </div>
      </div>

      {/* ── Row 2: Description ─────────────────────────────────────────────── */}
      <p
        className="line-clamp-2 pl-[30px] text-sm leading-relaxed text-stone-500"
        aria-label="Task description"
      >
        {task.description}
      </p>

      {/* ── Row 3: Due date + badges row ──────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 pl-[30px]">

        {/* Due date — overdue badge or normal gray date */}
        {overdue ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
            <span aria-hidden="true">⚠</span>
            Overdue · {formatDueDate(task.dueDate)}
          </span>
        ) : (
          <span className="text-xs text-stone-400">
            Due {formatDueDate(task.dueDate)}
          </span>
        )}

        {/* Spacer */}
        <span className="flex-1" aria-hidden="true" />

        {/* Priority badge */}
        <span
          className={[
            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
            priority.bg,
            priority.text,
          ].join(" ")}
          aria-label={`Priority: ${priority.label}`}
        >
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${priority.dot}`}
            aria-hidden="true"
          />
          {priority.label}
        </span>

        {/* Status pill */}
        <span
          className={[
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            effectiveStatus.bg,
            effectiveStatus.text,
          ].join(" ")}
          aria-label={`Status: ${effectiveStatus.label}`}
        >
          {effectiveStatus.label}
        </span>
      </div>
    </article>
  );
}

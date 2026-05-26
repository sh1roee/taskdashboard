// =============================================================================
// /src/app/dashboard/page.tsx
// QE360 Intern Task Manager — Main Dashboard Page (Craft Aesthetic)
//
// State owned here:
//   tasks          — full task array (mutated on toggle)
//   activeStatus   — status filter tab ("all" | "todo" | "in-progress" | "done")
//   activePriority — priority filter pill ("all" | "critical" | "high" | "medium" | "low")
//   isLoading      — 1.5s skeleton phase on first mount
//
// Derived (useMemo):
//   filteredTasks  — AND logic: status filter × priority filter
//
// Layout zones (top → bottom):
//   [sticky] SummaryHeader  — progress ring + stat counts
//   [scroll] FilterBar      — dual pill rows
//            TaskList       — 2-col grid of TaskCards
// =============================================================================

"use client";

import { useState, useEffect, useMemo, useCallback } from "react";

import { mockTasks } from "@/data/mockTasks";
import { Task, TaskStatus, PriorityFilter } from "@/types";

import { SummaryHeader } from "@/components/SummaryHeader";
import { FilterBar }     from "@/components/FilterBar";
import { TaskList }      from "@/components/TaskList";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

// =============================================================================
// Dashboard Page
// =============================================================================

export default function DashboardPage(): JSX.Element {
  // ── State ─────────────────────────────────────────────────────────────────

  const [tasks, setTasks]               = useState<Task[]>(mockTasks);
  const [activeStatus, setActiveStatus] = useState<TaskStatus>("all");
  const [activePriority, setActivePriority] = useState<PriorityFilter>("all");
  const [isLoading, setIsLoading]       = useState<boolean>(true);

  // ── Loading skeleton — 1.5s on first mount ────────────────────────────────

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // ── Handlers ──────────────────────────────────────────────────────────────

  /** Toggle a task's completed state; sync status to "done" / "todo". */
  const handleToggleComplete = useCallback((id: string): void => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nowDone = !task.completed;
        return {
          ...task,
          completed: nowDone,
          status: nowDone ? "done" : "todo",
        };
      })
    );
  }, []);

  const handleStatusChange   = useCallback((s: TaskStatus):    void => setActiveStatus(s),   []);
  const handlePriorityChange = useCallback((p: PriorityFilter): void => setActivePriority(p), []);

  // ── Derived: filtered tasks (AND logic) ───────────────────────────────────
  //
  // Step 1 — Status filter:
  //   "all"         → all tasks
  //   "done"        → completed === true
  //   "todo"        → status === "todo" AND not completed
  //   "in-progress" → status === "in-progress" AND not completed
  //
  // Step 2 — Priority filter (applied on top):
  //   "all"  → no additional filter
  //   other  → task.priority must match
  //
  const filteredTasks = useMemo((): Task[] => {
    return tasks
      .filter((task): boolean => {
        switch (activeStatus) {
          case "all":          return true;
          case "done":         return task.completed;
          case "todo":         return task.status === "todo" && !task.completed;
          case "in-progress":  return task.status === "in-progress" && !task.completed;
          default:             return true;
        }
      })
      .filter((task): boolean => {
        if (activePriority === "all") return true;
        return task.priority === activePriority;
      });
  }, [tasks, activeStatus, activePriority]);

  // ── Derived: summary stats (always from full unfiltered array) ────────────

  const completedCount  = useMemo(() => tasks.filter((t) => t.completed).length,  [tasks]);
  const remainingCount  = useMemo(() => tasks.filter((t) => !t.completed).length,  [tasks]);

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    // Warm canvas background fills the full viewport
    <div className="min-h-screen bg-[#FAF9F6]">

      {/* ── Zone 1: Sticky Progress Summary Header ────────────────────────── */}
      <SummaryHeader
        totalTasks={tasks.length}
        completedTasks={completedCount}
        remainingTasks={remainingCount}
      />

      {/* ── Page body ─────────────────────────────────────────────────────── */}
      <main
        id="main-content"
        className="mx-auto max-w-5xl px-4 py-8 md:px-8"
      >
        {/* ── Zone 2: Dual Filter Bar ─────────────────────────────────────── */}
        <div className="mb-6">
          <FilterBar
            activeStatus={activeStatus}
            activePriority={activePriority}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
          />
        </div>

        {/* ── Zone 3: Task Grid (or Skeleton during load) ───────────────────── */}
        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : (
          <>
            <TaskList
              tasks={filteredTasks}
              onToggleComplete={handleToggleComplete}
            />

            {/* Results count — subtle footer note */}
            {filteredTasks.length > 0 && (
              <p
                aria-live="polite"
                className="mt-8 text-center text-xs text-stone-400"
              >
                Showing {filteredTasks.length} of {tasks.length} tasks
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}

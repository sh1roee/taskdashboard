// =============================================================================
// /src/data/mockTasks.ts
// QE360 Intern Task Manager — Realistic Intern Task Seed Data
// 10 tasks spanning all statuses (todo / in-progress / done) and all
// priority levels (critical / high / medium / low). Due dates are set
// relative to 2026-05 so overdue logic fires on several tasks.
// =============================================================================

import { Task } from "@/types";

export const mockTasks: Task[] = [
  // ── CRITICAL ──────────────────────────────────────────────────────────────
  {
    id: "task-01",
    title: "Fix login page redirect bug blocking all interns",
    description:
      "After the latest deploy, OAuth redirect URLs are broken. New interns cannot access the portal at all.",
    dueDate: "2026-05-20", // overdue
    priority: "critical",
    status: "in-progress",
    completed: false,
    assignee: { name: "Maya Reyes", color: "bg-rose-400" },
  },
  {
    id: "task-02",
    title: "Restore prod database backup after accidental truncation",
    description:
      "The staging migration script ran against production. Partial data loss confirmed — needs immediate rollback.",
    dueDate: "2026-05-18", // overdue
    priority: "critical",
    status: "done",
    completed: true,
    assignee: { name: "Daniel Park", color: "bg-violet-400" },
  },

  // ── HIGH ──────────────────────────────────────────────────────────────────
  {
    id: "task-03",
    title: "Write Q3 onboarding report for new intern cohort",
    description:
      "Summarise the onboarding flow, tooling setup steps, and common blockers experienced by the May cohort.",
    dueDate: "2026-06-02",
    priority: "high",
    status: "todo",
    completed: false,
    assignee: { name: "Sofia Tan", color: "bg-amber-400" },
  },
  {
    id: "task-04",
    title: "Prepare slide deck for Monday all-hands standup",
    description:
      "Summarise sprint 14 progress, blockers, and next week's goals in 10 slides. Deadline is Friday EOD.",
    dueDate: "2026-05-30",
    priority: "high",
    status: "in-progress",
    completed: false,
    assignee: { name: "Leo Grant", color: "bg-sky-400" },
  },

  // ── MEDIUM ────────────────────────────────────────────────────────────────
  {
    id: "task-05",
    title: "Update API documentation for the /tasks endpoint",
    description:
      "The new pagination parameters and sort options are not yet reflected in the developer docs.",
    dueDate: "2026-06-10",
    priority: "medium",
    status: "todo",
    completed: false,
    assignee: { name: "Priya Nair", color: "bg-teal-400" },
  },
  {
    id: "task-06",
    title: "Review and merge PR #247 — search refactor",
    description:
      "PR replaces the old debounce utility with a cleaner custom hook. Needs code review and QA sign-off.",
    dueDate: "2026-05-22", // overdue
    priority: "medium",
    status: "done",
    completed: true,
    assignee: { name: "Alex Kim", color: "bg-indigo-400" },
  },
  {
    id: "task-07",
    title: "Conduct user interviews for the new dashboard redesign",
    description:
      "Schedule 30-minute sessions with 5 internal users to validate the proposed navigation changes.",
    dueDate: "2026-06-15",
    priority: "medium",
    status: "todo",
    completed: false,
    assignee: { name: "Maya Reyes", color: "bg-rose-400" },
  },

  // ── LOW ───────────────────────────────────────────────────────────────────
  {
    id: "task-08",
    title: "Audit design system color tokens for accessibility",
    description:
      "Check all color pairings against WCAG 2.1 AA contrast ratios and flag any failures.",
    dueDate: "2026-06-20",
    priority: "low",
    status: "in-progress",
    completed: false,
    assignee: { name: "Sofia Tan", color: "bg-amber-400" },
  },
  {
    id: "task-09",
    title: "Refactor legacy search component to use new hook",
    description:
      "Replace the class-based SearchBox with the functional useSearch hook introduced in v2.3.",
    dueDate: "2026-06-25",
    priority: "low",
    status: "todo",
    completed: false,
    assignee: { name: "Daniel Park", color: "bg-violet-400" },
  },
  {
    id: "task-10",
    title: "Write performance benchmark report for image pipeline",
    description:
      "Compare WebP vs AVIF loading times across three CDN providers. Summarise findings in a one-pager.",
    dueDate: "2026-05-28",
    priority: "low",
    status: "done",
    completed: true,
    assignee: { name: "Priya Nair", color: "bg-teal-400" },
  },
];

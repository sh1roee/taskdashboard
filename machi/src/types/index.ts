// =============================================================================
// /src/types/index.ts
// QE360 Intern Task Manager — Shared TypeScript Interfaces & Types
// Extended for Craft-aesthetic app: adds description, assignee, critical
// priority level, dual filter state (status + priority).
// =============================================================================

// -----------------------------------------------------------------------------
// Domain Primitives
// -----------------------------------------------------------------------------

/** All valid priority levels — ordered by urgency descending. */
export type Priority = "critical" | "high" | "medium" | "low";

/** All valid workflow statuses for a task. */
export type Status = "todo" | "in-progress" | "done";

/** Status filter tab values (adds "all" catch-all). */
export type TaskStatus = "all" | "todo" | "in-progress" | "done";

/** Priority filter values (adds "all" catch-all). */
export type PriorityFilter = "all" | "critical" | "high" | "medium" | "low";

// -----------------------------------------------------------------------------
// Domain: Task
// -----------------------------------------------------------------------------

/** Assignee information for a task card avatar. */
export interface Assignee {
  /** Display name — initials are derived from this at render time. */
  name: string;
  /** Tailwind bg color class for the avatar circle (e.g. "bg-violet-400"). */
  color: string;
}

/** Core task domain model. */
export interface Task {
  /** Unique identifier — used as React key and toggle target. */
  id: string;
  /** Display title — rendered in serif font (editorial weight). */
  title: string;
  /** Short description — max 2 lines, muted style. */
  description: string;
  /** ISO 8601 date string, e.g. "2025-06-12". Formatted at render time. */
  dueDate: string;
  /** Priority level — drives badge color and urgency indicator. */
  priority: Priority;
  /** Current workflow status. */
  status: Status;
  /** Whether the task has been marked complete via checkbox. */
  completed: boolean;
  /** Assigned team member for the avatar display. */
  assignee: Assignee;
}

// -----------------------------------------------------------------------------
// Component Props: ProgressRing
// -----------------------------------------------------------------------------

/** Props for the animated SVG circular progress ring. */
export interface ProgressRingProps {
  /** 0–100 percentage value. */
  percentage: number;
  /** Total task count for the center label. */
  total: number;
  /** Completed count for the center label. */
  completed: number;
}

// -----------------------------------------------------------------------------
// Component Props: SummaryHeader
// -----------------------------------------------------------------------------

/** Props for the sticky progress summary header. */
export interface SummaryHeaderProps {
  /** Total number of tasks (all statuses). */
  totalTasks: number;
  /** Count of completed tasks. */
  completedTasks: number;
  /** Count of remaining (not done) tasks. */
  remainingTasks: number;
}

// -----------------------------------------------------------------------------
// Component Props: FilterBar
// -----------------------------------------------------------------------------

/** Props for the dual-filter pill bar. */
export interface FilterBarProps {
  /** Active status tab. */
  activeStatus: TaskStatus;
  /** Active priority filter. */
  activePriority: PriorityFilter;
  /** Fires when the user selects a different status tab. */
  onStatusChange: (status: TaskStatus) => void;
  /** Fires when the user selects a different priority filter. */
  onPriorityChange: (priority: PriorityFilter) => void;
}

// -----------------------------------------------------------------------------
// Component Props: TaskCard
// -----------------------------------------------------------------------------

/** Props for an individual TaskCard. */
export interface TaskCardProps {
  /** The task data to render. */
  task: Task;
  /** Callback invoked when the checkbox is toggled. Passes the task id. */
  onToggleComplete: (id: string) => void;
}

// -----------------------------------------------------------------------------
// Component Props: TaskList
// -----------------------------------------------------------------------------

/** Props for the TaskList grid container. */
export interface TaskListProps {
  /** The filtered array of tasks to display. */
  tasks: Task[];
  /** Passed through to each TaskCard checkbox. */
  onToggleComplete: (id: string) => void;
}

// -----------------------------------------------------------------------------
// Component Props: EmptyState
// -----------------------------------------------------------------------------

/** Props for the EmptyState component. */
export interface EmptyStateProps {
  /** Message shown when no tasks match the current filters. */
  message: string;
}

// -----------------------------------------------------------------------------
// Component Props: LoadingSkeleton
// -----------------------------------------------------------------------------

/** Props for the LoadingSkeleton container. */
export interface LoadingSkeletonProps {
  /** Number of skeleton cards to render. */
  count: number;
}

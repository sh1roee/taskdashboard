// =============================================================================
// /src/components/TaskList.tsx
// Mochi TaskBoard — Task Grid Container
// Renders filtered tasks in a responsive 2-column card grid on md+,
// single column on mobile. Shows EmptyState when the array is empty.
// =============================================================================

import { TaskListProps } from "@/types";
import { TaskCard } from "@/components/TaskCard";
import { EmptyState } from "@/components/EmptyState";

/**
 * TaskList
 *
 * Pure layout component — maps the `tasks` array to TaskCards.
 * Grid: 1-col on mobile (< md), 2-col on md+.
 * Passes `onToggleComplete` straight through to each card.
 */
export function TaskList({ tasks, onToggleComplete }: TaskListProps): JSX.Element {
  if (tasks.length === 0) {
    return (
      <EmptyState message="No tasks match your current filters." />
    );
  }

  return (
    <section
      aria-label="Task list"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </section>
  );
}

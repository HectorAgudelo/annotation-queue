import type { Task } from "../types";

export type TaskListProps = {
  tasks: Task[];
  selectedId: number | null;
  onSelect: (id: number) => void;
};

/**
 * The list of tasks.
 * - Render a <ul aria-label="Tasks"> with one TaskItem per task.
 * - If there are no tasks, show the text "No tasks match this filter."
 */
export function TaskList(_props: TaskListProps) {
  // TODO: implement
  return null;
}

import type { Task } from "../types";

export type TaskDetailProps = {
  task: Task | null; // null = nothing selected
};

/**
 * The detail panel next to the list.
 * - Wrap everything in <section aria-label="Task details">.
 * - No task: show the text "Select a task to see details."
 * - A task: show its title in an <h2>, plus status, data type, assignee
 *   ("Unassigned" when assignee is null) and description.
 */
export function TaskDetail(_props: TaskDetailProps) {
  // TODO: implement
  return null;
}

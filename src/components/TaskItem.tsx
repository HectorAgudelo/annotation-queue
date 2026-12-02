import type { Task } from "../types";

export type TaskItemProps = {
  task: Task;
  isSelected: boolean;
  onSelect: (id: number) => void;
};

/**
 * One row in the list.
 * - Render a <li> with a <button> inside it, so the row works with the keyboard.
 * - Show the task title and its status (use STATUS_LABELS from ../types).
 * - Clicking the button calls onSelect with the task id.
 * - The selected row's button must have aria-pressed={true}, and look highlighted (CSS).
 */
export function TaskItem(_props: TaskItemProps) {
  // TODO: implement
  return null;
}

import type { Filter, Task } from "../types";

/**
 * Return the tasks that match the filter.
 * - "all" returns every task.
 * - Any status returns only tasks with that status.
 * Must NOT change the array it receives.
 */
export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  // TODO: implement
  void filter;
  return tasks;
}

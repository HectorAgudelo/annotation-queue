// Types for the annotation queue. These are given — you don't need to change them.

export type Status = "pending" | "in_progress" | "done";

// The filter can be any status, or "all" to show every task.
export type Filter = Status | "all";

export type DataType = "image" | "text" | "audio";

export type Task = {
  id: number;
  title: string;
  status: Status;
  dataType: DataType;
  assignee: string | null; // null = nobody has picked it up yet
  description: string;
};

// Labels for the filter buttons, in the order they should appear.
export const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "done", label: "Done" },
];

// Readable text for each status (use it in the list and the detail panel).
export const STATUS_LABELS: Record<Status, string> = {
  pending: "Pending",
  in_progress: "In progress",
  done: "Done",
};

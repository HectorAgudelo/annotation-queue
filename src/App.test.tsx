import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import { initialTasks } from "./data/tasks";

function taskRows() {
  return within(screen.getByRole("list", { name: "Tasks" })).getAllByRole("listitem");
}

function detailPanel() {
  return screen.getByRole("region", { name: "Task details" });
}

describe("Annotation queue", () => {
  it("shows every task and the All filter is active at the start", () => {
    render(<App />);
    expect(taskRows()).toHaveLength(initialTasks.length);
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Pending" })).toHaveAttribute("aria-pressed", "false");
  });

  it("shows a hint in the detail panel when nothing is selected", () => {
    render(<App />);
    expect(within(detailPanel()).getByText("Select a task to see details.")).toBeInTheDocument();
  });

  it("filters the list when a status button is clicked", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Pending" }));

    const pending = initialTasks.filter((t) => t.status === "pending");
    expect(taskRows()).toHaveLength(pending.length);
    pending.forEach((t) => expect(screen.getByText(t.title)).toBeInTheDocument());
    expect(screen.getByRole("button", { name: "Pending" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
  });

  it("selects a task and shows it in the detail panel", async () => {
    const user = userEvent.setup();
    render(<App />);
    const task = initialTasks[1];
    const row = screen.getByRole("button", { name: new RegExp(task.title) });
    await user.click(row);

    expect(row).toHaveAttribute("aria-pressed", "true");
    expect(within(detailPanel()).getByRole("heading", { name: task.title })).toBeInTheDocument();
  });

  it("clears the selection when the filter changes", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: new RegExp(initialTasks[0].title) }));
    await user.click(screen.getByRole("button", { name: "Done" }));

    expect(within(detailPanel()).getByText("Select a task to see details.")).toBeInTheDocument();
  });
});

// BONUS (only if you finish early): remove ".skip" to turn these on.
describe.skip("Bonus: mark as done", () => {
  it("has a Mark as done button in the detail panel that changes the task status", async () => {
    const user = userEvent.setup();
    render(<App />);
    const task = initialTasks.find((t) => t.status === "pending")!;
    await user.click(screen.getByRole("button", { name: new RegExp(task.title) }));
    await user.click(within(detailPanel()).getByRole("button", { name: "Mark as done" }));

    await user.click(screen.getByRole("button", { name: "Pending" }));
    expect(screen.queryByText(task.title)).not.toBeInTheDocument();
  });
});

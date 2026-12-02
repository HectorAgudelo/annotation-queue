import { describe, expect, it } from "vitest";
import { initialTasks } from "../data/tasks";
import { filterTasks } from "./filterTasks";

describe("filterTasks", () => {
  it('returns every task for "all"', () => {
    expect(filterTasks(initialTasks, "all")).toHaveLength(initialTasks.length);
  });

  it("returns only tasks with the chosen status", () => {
    const result = filterTasks(initialTasks, "pending");
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((t) => t.status === "pending")).toBe(true);
    expect(result).toHaveLength(initialTasks.filter((t) => t.status === "pending").length);
  });

  it("returns an empty array when nothing matches", () => {
    const onlyDone = initialTasks.filter((t) => t.status === "done");
    expect(filterTasks(onlyDone, "pending")).toEqual([]);
  });

  it("does not change the array it receives", () => {
    const copy = [...initialTasks];
    filterTasks(initialTasks, "done");
    expect(initialTasks).toEqual(copy);
  });
});

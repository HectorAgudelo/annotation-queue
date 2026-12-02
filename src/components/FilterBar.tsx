import type { Filter } from "../types";

export type FilterBarProps = {
  activeFilter: Filter;
  onFilterChange: (filter: Filter) => void;
};

/**
 * One button per option in FILTER_OPTIONS (from ../types).
 * - Clicking a button calls onFilterChange with that option's value.
 * - The active button must have aria-pressed={true}; the others aria-pressed={false}.
 * - The active button should also look different (CSS).
 */
export function FilterBar(_props: FilterBarProps) {
  // TODO: implement
  return null;
}

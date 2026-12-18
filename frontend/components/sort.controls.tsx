import type { SortDirection, SortOption } from "#/utils/sortutils";
type SortControlsProps<T> = {
  options: SortOption<T>[];
  sortBy: keyof T;
  direction: SortDirection;
  onSortByChange: (key: keyof T) => void;
  onDirectionChange: (direction: SortDirection) => void;
};

export function SortControls<T>({
  options,
  sortBy,
  direction,
  onSortByChange,
  onDirectionChange,
}: SortControlsProps<T>) {
  return (
  <div className="flex flex-wrap items-center gap-2">
<select
  value={String(sortBy)}
  onChange={(e) => {
    const option = options.find(
      (item) => String(item.value) === e.target.value,
    );
    if (option) onSortByChange(option.value);
  }}
>
  {options.map((option) => (
    <option
      key={String(option.value)}
      value={String(option.value)}
    >
      {option.label}
    </option>
  ))}
</select>

  <button
    type="button"
    onClick={() =>
      onDirectionChange(direction === "asc" ? "desc" : "asc")
    }
    className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-black dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
  >
    {direction === "asc" ? "↑ Ascending" : "↓ Descending"}
  </button>
</div>
  );
}

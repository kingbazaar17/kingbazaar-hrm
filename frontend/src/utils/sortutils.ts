
export type SortDirection = "asc" | "desc";

export type SortOption<T> = {
  label: string;
  value: keyof T;
  type?: "string" | "number" | "date";
};

export type SortConfig<T> = {
  key: keyof T;
  direction: SortDirection;
  type?: "string" | "number" | "date";
};

export function sortData<T>(
  data: T[],
  config: SortConfig<T>,
): T[] {
  const { key, direction, type } = config;

  return [...data].sort((a, b) => {
    const first = a[key];
    const second = b[key];

    // Keep missing values at the bottom
    if (first == null) return 1;
    if (second == null) return -1;

    let comparison = 0;

    if (type === "number") {
      comparison = Number(first) - Number(second);
    } else if (type === "date") {
      comparison =
        new Date(first as string | number).getTime() -
        new Date(second as string | number).getTime();
    } else {
      comparison = String(first).localeCompare(
        String(second),
        undefined,
        { numeric: true, sensitivity: "base" },
      );
    }

    return direction === "asc" ? comparison : -comparison;
  });
}

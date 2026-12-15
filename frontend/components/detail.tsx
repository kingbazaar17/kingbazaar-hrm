export function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs text-neutral-400 dark:text-neutral-500">
        {label}
      </p>

      <p className="break-words text-sm font-medium capitalize text-neutral-800 dark:text-neutral-200">
        {value}
      </p>
    </div>
  );
}
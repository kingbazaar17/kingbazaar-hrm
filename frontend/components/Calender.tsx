
import { useEffect, useState } from "react";

type AdminCalendarProps = {
  value?: Date;
  onSearch: (date: string) => void;
  minYear?: number;
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

export function AdminCalendar({
  value,
  onSearch,
  minYear = 2020,
}: AdminCalendarProps) {
  const today = new Date();

  const [selectedDate, setSelectedDate] = useState<Date>(
    value ?? today,
  );

  const [viewDate, setViewDate] = useState(
    value ?? today,
  );

  useEffect(() => {
    if (value) {
      setSelectedDate(value);
      setViewDate(value);
    }
  }, [value]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const totalDays = new Date(year, month + 1, 0).getDate();

  const years = Array.from(
    { length: today.getFullYear() - minYear + 1 },
    (_, index) => today.getFullYear() - index,
  );

  const selectDate = (day: number) => {
    setSelectedDate(new Date(year, month, day));
  };

  const changeMonth = (direction: number) => {
    const next = new Date(year, month + direction, 1);

    if (next > new Date(today.getFullYear(), today.getMonth(), 1)) {
      return;
    }

    if (next.getFullYear() < minYear) return;

    setViewDate(next);
  };

  const handleSearch = () => {
    const date = [
      selectedDate.getFullYear(),
      String(selectedDate.getMonth() + 1).padStart(2, "0"),
      String(selectedDate.getDate()).padStart(2, "0"),
    ].join("-");

    onSearch(date);
  };

  return (
    <div className="w-full max-w-md space-y-5 rounded-2xl bg-muted/40 p-5">
      {/* Month and year */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <select
            value={month}
            onChange={(event) =>
              setViewDate(
                new Date(year, Number(event.target.value), 1),
              )
            }
            className="bg-transparent font-semibold outline-none"
          >
            {months.map((name, index) => (
              <option
                key={name}
                value={index}
                disabled={
                  year === today.getFullYear() &&
                  index > today.getMonth()
                }
              >
                {name}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(event) =>
              setViewDate(
                new Date(Number(event.target.value), month, 1),
              )
            }
            className="bg-transparent font-semibold outline-none"
          >
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            disabled={year === minYear && month === 0}
            className="rounded-lg bg-background p-2 hover:bg-accent disabled:opacity-30"
            aria-label="Previous month"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            disabled={
              year === today.getFullYear() &&
              month === today.getMonth()
            }
            className="rounded-lg bg-background p-2 hover:bg-accent disabled:opacity-30"
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-center">
        {weekdays.map((day) => (
          <span
            key={day}
            className="py-2 text-xs font-medium text-muted-foreground"
          >
            {day}
          </span>
        ))}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-7 gap-y-2 text-center">
        {Array.from({ length: firstDay }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}

        {Array.from({ length: totalDays }, (_, index) => index + 1).map(
          (day) => {
            const date = new Date(year, month, day);

            const isSelected =
              selectedDate.getFullYear() === year &&
              selectedDate.getMonth() === month &&
              selectedDate.getDate() === day;

            const isToday =
              today.getFullYear() === year &&
              today.getMonth() === month &&
              today.getDate() === day;

            const isFuture = date > today;

            return (
              <button
                key={day}
                type="button"
                disabled={isFuture}
                onClick={() => selectDate(day)}
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl text-sm transition-colors
                  ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }
                  ${isToday && !isSelected ? "font-bold text-primary" : ""}
                  ${isFuture ? "cursor-not-allowed opacity-30" : ""}`}
              >
                {day}
              </button>
            );
          },
        )}
      </div>

      {/* Selected date */}
      <div className="rounded-xl bg-background p-3">
        <p className="text-xs text-muted-foreground">Selected date</p>
        <p className="mt-1 font-semibold">
          {selectedDate.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Search */}
      <button
        type="button"
        onClick={handleSearch}
        className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Search Attendance
      </button>
    </div>
  );
}

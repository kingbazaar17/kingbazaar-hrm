
import { useEffect, useRef, useState } from "react";
import type { DatePayload } from "../types/DatePayloadType";
export interface UserDateProps {
  fromYear?: number;
  toYear?: number;
  onlyYear?: number | "current";
  handleCallback?: (payload: DatePayload) => unknown | Promise<unknown>;
  onSuccess?: (result: unknown, payload: DatePayload) => void;
  onError?: (error: unknown, payload: DatePayload) => void;
  value?: string;
  defaultValue?: string;
  onChange?: (payload: DatePayload) => void;
  label?: string;
  disabled?: boolean;
}

const MIN_YEAR = 1;
const MAX_YEAR = 99999;

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const pad = (n: number, size = 2) => String(n).padStart(size, "0");

const toPayload = (
  year: number,
  month: number,
  day: number,
): DatePayload => ({
  date: `${pad(year, 4)}-${pad(month, 2)}-${pad(day)}`,
  year,
  month,
  day,
});

const makeDate = (year: number, monthIndex: number, day: number) => {
  const date = new Date(2000, 0, 1);
  date.setFullYear(year, monthIndex, day);
  return date;
};

const parse = (iso?: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? "");

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = makeDate(year, month - 1, day);

  if (
    year < MIN_YEAR ||
    year > MAX_YEAR ||
    month < 1 ||
    month > 12 ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return { year, month };
};

export default function UserDate({
  fromYear,
  toYear,
  onlyYear,
  handleCallback,
  onSuccess,
  onError,
  value,
  defaultValue,
  onChange,
  label,
  disabled = false,
}: UserDateProps) {
  const [today, setToday] = useState<DatePayload | null>(null);
  const [internal, setInternal] = useState(defaultValue ?? "");
  const [view, setView] = useState<{
    year: number;
    month: number;
  } | null>(null);

  const [yearDraft, setYearDraft] = useState<string | null>(null);

  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");

  const busy = useRef(false);

  useEffect(() => {
    const now = new Date();

    setToday(
      toPayload(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
      ),
    );
  }, []);

  const selected = value ?? internal;

  useEffect(() => {
    const next = parse(value);

    if (next) setView(next);
  }, [value]);

  if (!today) {
    return (
      <div className="w-full max-w-sm animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="h-8 w-32 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="mt-5 grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => (
            <div
              key={i}
              className="h-9 rounded-lg bg-slate-100 dark:bg-slate-800"
            />
          ))}
        </div>
      </div>
    );
  }

  const locked =
    onlyYear === "current" ? today.year : onlyYear;

  const min = locked ?? fromYear ?? MIN_YEAR;
  const max = locked ?? toYear ?? MAX_YEAR;

  const bounded = min !== MIN_YEAR && max !== MAX_YEAR;

  const wanted = view ?? parse(selected) ?? today;

  const year = Math.min(Math.max(wanted.year, min), max);

  const month =
    wanted.year < min ? 1 :
    wanted.year > max ? 12 :
    wanted.month;

  const firstWeekday = makeDate(year, month - 1, 1).getDay();

  const daysInMonth = makeDate(year, month, 0).getDate();

  const atStart = year === min && month === 1;
  const atEnd = year === max && month === 12;

  const move = (step: number) => {
    const date = makeDate(year, month - 1 + step, 1);

    setView({
      year: date.getFullYear(),
      month: date.getMonth() + 1,
    });
  };

  const commitYear = () => {
    const typed = Number(yearDraft);

    if (
      yearDraft &&
      Number.isInteger(typed) &&
      typed >= min &&
      typed <= max
    ) {
      setView({ year: typed, month });
    }

    setYearDraft(null);
  };

  const pick = async (day: number) => {
    if (busy.current || disabled) return;

    const payload = toPayload(year, month, day);

    setInternal(payload.date);
    onChange?.(payload);

    if (!handleCallback) return;

    busy.current = true;
    setStatus("pending");

    try {
      const result = await handleCallback(payload);

      setStatus("success");
      onSuccess?.(result, payload);
    } catch (error) {
      setStatus("error");
      onError?.(error, payload);
    } finally {
      busy.current = false;
    }
  };

  const navClass =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-lg font-semibold text-slate-600 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:bg-blue-950 dark:hover:text-blue-400";

  const fieldClass =
    "h-9 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-2 text-sm font-semibold text-slate-800 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

  return (
    <div
      className={`w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/20 ${
        disabled ? "opacity-60" : ""
      }`}
    >
      {/* Gradient accent */}
      <div className="h-1.5 w-full bg-linear-to-r from-blue-600 via-indigo-500 to-red-500" />

      <div className="p-4 sm:p-5">
        {label && (
          <div className="mb-4 flex items-center justify-between">
            <label className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {label}
            </label>

            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              Calendar
            </span>
          </div>
        )}

        {/* Calendar navigation */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={navClass}
            onClick={() => move(-1)}
            disabled={disabled || atStart}
            aria-label="Previous month"
          >
            ‹
          </button>

          <select
            className={fieldClass}
            value={month}
            disabled={disabled}
            aria-label="Month"
            onChange={(e) =>
              setView({
                year,
                month: Number(e.target.value),
              })
            }
          >
            {MONTHS.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>

          {bounded ? (
            <select
              className={fieldClass}
              value={year}
              aria-label="Year"
              disabled={disabled || min === max}
              onChange={(e) =>
                setView({
                  year: Number(e.target.value),
                  month,
                })
              }
            >
              {Array.from(
                { length: Math.max(max - min + 1, 1) },
                (_, i) => min + i,
              ).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          ) : (
            <input
              className={`${fieldClass} max-w-20`}
              type="number"
              aria-label="Year"
              min={min}
              max={max}
              disabled={disabled}
              value={yearDraft ?? year}
              onChange={(e) => setYearDraft(e.target.value)}
              onBlur={commitYear}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitYear();
                }
              }}
            />
          )}

          <button
            type="button"
            className={navClass}
            onClick={() => move(1)}
            disabled={disabled || atEnd}
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        {/* Weekdays */}
        <div className="mt-5 grid grid-cols-7 gap-1">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-2 text-center text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500"
            >
              {day}
            </div>
          ))}

          {/* Empty spaces */}
          {Array.from({ length: firstWeekday }, (_, i) => (
            <div key={`blank-${i}`} />
          ))}

          {/* Calendar days */}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const { date } = toPayload(year, month, day);

            const isSelected = date === selected;
            const isToday = date === today.date;

            return (
              <button
                key={date}
                type="button"
                aria-label={date}
                aria-pressed={isSelected}
                disabled={
                  disabled || status === "pending"
                }
                onClick={() => pick(day)}
                className={`
                  relative flex h-10 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200
                  disabled:cursor-not-allowed disabled:opacity-40
                  ${
                    isSelected
                      ? "bg-linear-to-br from-blue-600 via-indigo-600 to-red-500 text-white shadow-lg shadow-blue-500/25"
                      : isToday
                        ? "border border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
                        : "border border-transparent text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:border-blue-900 dark:hover:bg-blue-950/50 dark:hover:text-blue-400"
                  }
                `}
              >
                {day}

                {isToday && !isSelected && (
                  <span className="absolute bottom-1 h-1 w-1 rounded-full bg-red-500" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-5 flex min-h-9 items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {selected || "No date selected"}
            </span>
          </div>

          <div className="text-xs font-semibold">
            {status === "pending" && (
              <span className="animate-pulse text-blue-500">
                Saving...
              </span>
            )}

            {status === "success" && (
              <span className="text-emerald-500">
                Done ✓
              </span>
            )}

            {status === "error" && (
              <span className="text-red-500">
                Request failed
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

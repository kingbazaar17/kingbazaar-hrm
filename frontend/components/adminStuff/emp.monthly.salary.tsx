
import { useMemo, useState } from "react";
import { Route } from "#/routes/admin/emp-monthly/$empId";
import { sortData } from "#/utils/sortutils"; 
import type { SortDirection } from "#/utils/sortutils"; 
const sortOptions = [
  { label: "Month", value: "month", type: "date" },
  { label: "Monthly Salary", value: "monthlySalary", type: "number" },
  { label: "Remaining Salary", value: "remainingSalary", type: "number" },
  { label: "Total Deductions", value: "totalDeductionAmount", type: "number" },
  { label: "Late Days", value: "totalLateDays", type: "number" },
  { label: "Grace Days Used", value: "graceDaysUsed", type: "number" },
] as const;

type SortKey = (typeof sortOptions)[number]["value"];

const EmpMonthlySalary = () => {
  const { monthlySalaries } = Route.useRouteContext();

  const [sortBy, setSortBy] = useState<SortKey>("month");
  const [direction, setDirection] = useState<SortDirection>("desc");

  const sortedSalaries = useMemo(() => {
    const option = sortOptions.find((item) => item.value === sortBy);

    return sortData(monthlySalaries, {
      key: sortBy,
      direction,
      type: option?.type,
    });
  }, [monthlySalaries, sortBy, direction]);

  return (
    <section className="space-y-4">
      {/* Header and sorting */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">
            Monthly Salary History
          </h2>
          <p className="text-sm text-neutral-500">
            Monthly salary and deduction records.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="rounded-lg border bg-transparent px-3 py-2 text-sm"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                Sort by {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              setDirection((prev) =>
                prev === "asc" ? "desc" : "asc",
              )
            }
            className="rounded-lg border px-3 py-2 text-sm"
            title="Change sort direction"
          >
            {direction === "asc" ? "↑" : "↓"}
          </button>
        </div>
      </div>

      {sortedSalaries.length === 0 ? (
        <div className="rounded-xl border p-6 text-center">
          <p className="text-sm text-neutral-500">
            No salary records found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {sortedSalaries.map((salary: any) => (
            <div
              key={String(salary._id)}
              className="space-y-5 rounded-xl border p-5"
            >
              {/* Month */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {new Date(
                      `${salary.month}-01T00:00:00`,
                    ).toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {salary.employeeId}
                  </p>
                </div>

                <span className="rounded-full border px-3 py-1 text-xs">
                  {salary.totalLateDays ?? 0} Late Days
                </span>
              </div>

              {/* Salary summary */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-neutral-500">
                    Monthly Salary
                  </p>
                  <p className="text-lg font-semibold">
                    ₹{(salary.monthlySalary ?? 0).toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Remaining Salary
                  </p>
                  <p className="text-lg font-semibold">
                    ₹{(salary.remainingSalary ?? 0).toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Total Deductions
                  </p>
                  <p className="font-medium">
                    ₹{(salary.totalDeductionAmount ?? 0).toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Grace Days
                  </p>
                  <p className="font-medium">
                    {salary.graceDaysUsed ?? 0} /{" "}
                    {salary.graceDaysAllowed ?? 0}
                  </p>
                </div>
              </div>

              {/* Deduction history */}
              <div className="space-y-3 border-t pt-4">
                <h4 className="text-sm font-semibold">
                  Deduction History
                </h4>

                {!salary.deductions?.length ? (
                  <p className="text-sm text-neutral-500">
                    No deductions recorded.
                  </p>
                ) : (
                  salary.deductions.map((deduction: any) => (
                    <div
                      key={String(deduction._id)}
                      className="flex items-center justify-between text-sm"
                    >
                      <div>
                        <p className="font-medium">
                          {deduction.workDate}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {deduction.percentage}% deduction
                        </p>
                      </div>

                      <p className="font-medium">
                        ₹{(deduction.amount ?? 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default EmpMonthlySalary;

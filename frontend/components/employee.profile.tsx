
import { formatCurrency } from "#/helpers/formatCurrency";
import { Route as EmployeeRoute } from "../src/routes/employee";

export default function EmployeeProfile() {
  const { user } = EmployeeRoute.useRouteContext();
  if (user.role !== "employee") {
    return null;
  }

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const initials = user.employeeName
    .split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="w-full max-w-3xl space-y-6 text-neutral-900 dark:text-neutral-100">

      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">
          My Profile
        </h1>
        <span className="text-xs tracking-widest text-neutral-400 dark:text-neutral-500">
          KINGBAZAR / HRM
        </span>
      </header>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-8">

        <div className="flex items-center gap-4 sm:gap-5">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-xl font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 sm:size-16">
            {initials}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
              {user.employeeName}
            </h2>

            <p className="mt-1 text-sm capitalize text-neutral-500 dark:text-neutral-400">
              {user.category.replaceAll("_", " ")}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-neutral-100 px-3 py-1 capitalize text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                {user.status}
              </span>

              <span className="text-neutral-500 dark:text-neutral-400">
                {user.presence}
              </span>
            </div>
          </div>
        </div>

        <div className="my-7 border-t border-neutral-100 dark:border-neutral-800" />

        <h3 className="mb-5 text-xs font-semibold tracking-widest text-neutral-400 dark:text-neutral-500">
          EMPLOYEE INFORMATION
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Detail label="Employee ID" value={String(user.employeeId)} />
          <Detail label="Account Role" value={user.role} />
        </div>

        <div className="my-7 border-t border-neutral-100 dark:border-neutral-800" />

        <div className="flex items-center justify-between">
          <div>
            <p className="mt-1 text-sm text-neutral-400 dark:text-neutral-500">
              Monthly salary
            </p>
            <p className="wrap-break-word text-2xl font-semibold tracking-tight sm:text-3xl">
              {
                formatCurrency(user.employeeSalary as number)
              }
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-widest text-neutral-400 dark:text-neutral-500">
              Daily Salary
            </h3>
            <p className="wrap-break-word text-2xl font-semibold tracking-tight sm:text-3xl">
              {
                formatCurrency(user.dailySalary as number)
              }
            </p>
          </div>
        </div>
        <div className="mt-3">
          <h2 className="mb-4 text-xs font-semibold tracking-widest text-neutral-400 dark:text-neutral-500">Remaining Salary</h2>
          <p className="wrap-break-word text-2xl font-semibold tracking-tight sm:text-3xl">
            {
              formatCurrency(user.remainingSalary as number)
            }
          </p>
        </div>
        <div className="my-7 border-t border-neutral-100 dark:border-neutral-800" />
        <h3 className="mb-5 text-xs font-semibold tracking-widest text-neutral-400 dark:text-neutral-500">
          ACCOUNT ACTIVITY
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Detail label="Joined" value={formatDate(user.createdAt)} />
          <Detail label="Last updated" value={formatDate(user.updatedAt)} />
        </div>
      </div>

      <p className="text-center text-xs tracking-widest text-neutral-400 dark:text-neutral-500">
        KINGBAZAR · EMPLOYEE PORTAL
      </p>
    </section>
  );
}

function Detail({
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

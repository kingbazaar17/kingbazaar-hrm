
import { Route as EmployeeRoute } from "../src/routes/employee";
import { Detail } from "./detail";
export default function EmployeeProfile() {
  const { user } = EmployeeRoute.useRouteContext();
  if (user.role !== "employee") {
    return null;
  }

  const initials = user.employeeName
    .split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <>

      <div className="relative mt-20 flex items-center justify-center overflow-hidden border-y border-blue-200/60 bg-gradient-to-br from-blue-50/60 via-white to-rose-50/50 py-8 transition-colors duration-300 dark:border-white/10 dark:from-[#080b18] dark:via-[#101629] dark:to-[#1b1023] md:mt-5">

        {/* Ambient glow */}
        <div className="pointer-events-none absolute -left-20 top-0 size-64 rounded-full bg-blue-400/20 blur-[100px] dark:bg-blue-600/20" />
        <div className="pointer-events-none absolute -right-20 bottom-0 size-64 rounded-full bg-pink-400/15 blur-[100px] dark:bg-rose-500/15" />

        <section className="relative z-10 w-full max-w-3xl space-y-6 px-4 text-slate-900 dark:text-slate-100">

          {/* Profile header */}
          <div className="rounded-2xl border border-blue-100/80 bg-white/80 p-5 shadow-[0_8px_35px_rgba(59,130,246,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111629]/80 dark:shadow-[0_0_35px_rgba(59,130,246,0.07)] sm:p-7">

            <div className="flex items-center gap-4 sm:gap-5">

              {/* Initials */}
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-blue-300/30 bg-gradient-to-br from-blue-500 via-indigo-500 to-rose-500 text-xl font-bold text-white shadow-[0_0_25px_rgba(99,102,241,0.3)] sm:size-16">
                {initials}
              </div>

              {/* Employee identity */}
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
                  {user.employeeName}
                </h2>

                <p className="mt-1 text-sm capitalize text-indigo-600 dark:text-indigo-400">
                  {user.category.replaceAll("_", " ")}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">

                  <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-medium capitalize text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300">
                    {user.status}
                  </span>

                  <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-medium ${user.presence === "online"
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                      : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
                    }`}>
                    <span className={`size-1.5 rounded-full ${user.presence === "online"
                        ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                        : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
                      }`} />
                    {user.presence}
                  </span>

                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="my-7 h-px bg-gradient-to-r from-transparent via-blue-300/70 to-transparent dark:via-indigo-400/30" />

            {/* Employee information */}
            <div className="mb-5 flex items-center gap-2">
              <div className="size-1.5 rounded-full bg-gradient-to-r from-blue-500 to-rose-500 shadow-[0_0_8px_rgba(99,102,241,0.7)]" />
              <h3 className="text-xs font-semibold tracking-[0.18em] text-slate-500 dark:text-slate-400">
                EMPLOYEE INFORMATION
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 transition-all hover:border-blue-300 hover:shadow-[0_0_18px_rgba(59,130,246,0.08)] dark:border-blue-400/10 dark:bg-blue-500/[0.06] dark:hover:border-blue-400/30">
                <Detail label="Employee ID" value={String(user.employeeId)} />
              </div>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 transition-all hover:border-indigo-300 hover:shadow-[0_0_18px_rgba(99,102,241,0.08)] dark:border-indigo-400/10 dark:bg-indigo-500/[0.06] dark:hover:border-indigo-400/30">
                <Detail label="Account Role" value={user.role} />
              </div>

              {user.daysWorked && (
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4 transition-all hover:border-emerald-300 hover:shadow-[0_0_18px_rgba(16,185,129,0.08)] dark:border-emerald-400/10 dark:bg-emerald-500/[0.06] dark:hover:border-emerald-400/30 sm:col-span-2">
                  <p className="text-xs tracking-wider text-slate-500 dark:text-slate-400 md:text-sm">
                    Days Worked in month excluding Sundays
                  </p>

                  <p className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    {user.daysWorked} days out of {user.totalWorkingDays} days
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-[10px] font-semibold tracking-[0.2em] text-slate-400 dark:text-slate-500">
            <span className="text-blue-600 dark:text-blue-400">KINGBAZAR</span>
            {" · "}
            EMPLOYEE PORTAL
          </p>

        </section>
      </div>
    </>

  );
}



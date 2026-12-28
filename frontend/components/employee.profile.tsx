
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
      <div className="flex justify-center items-center mt-20 md:mt-5 border-t border-b dark:border-white/20 py-4">
        <section className="w-full max-w-3xl space-y-6 text-neutral-900 dark:text-neutral-100 px-2">
          <div>
            <div className="">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="flex size-14 shrink-0 items-center
             justify-center rounded-xl bg-neutral-100 text-xl 
             text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 sm:size-16">
                  {initials}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-lg tracking-tight sm:text-xl">
                    {user.employeeName}
                  </h2>

                  <p className="mt-1 text-sm capitalize text-neutral-500 dark:text-neutral-400">
                    {user.category.replaceAll("_", " ")}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-neutral-100 
                  px-3 py-1 capitalize text-neutral-700 
                    dark:bg-neutral-800
                 dark:text-neutral-200">
                      {user.status}
                    </span>
                    <span className={`${user.presence === "online" ? "text-green-500" : "text-red-400"}`}>
                      {user.presence}
                    </span>
                  </div>
                </div>
              </div>

              <div className="my-7 border-t border-black dark:border-neutral-800" />

              <h3 className="mb-5 text-xs tracking-widest text-neutral-400 dark:text-neutral-500">
                EMPLOYEE INFORMATION
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Detail label="Employee ID" value={String(user.employeeId)} />
                <Detail label="Account Role" value={user.role} />
                <div>
                  {
                    user.daysWorked && (
                      <>
                        <p className="text-xs md:text-sm text-neutral-500 tracking-wider">Days Worked in month excluding sundays</p>
                        <p className="text-[10px] md:text-sm text-green-600 font-sf-pro-semibold">{user.daysWorked} days out of {user.totalWorkingDays} days</p>
                      </>
                    )
                  }
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-xs tracking-widest text-neutral-400 dark:text-neutral-500">
            KINGBAZAR · EMPLOYEE PORTAL
          </p>

        </section>
      </div>
    </>

  );
}



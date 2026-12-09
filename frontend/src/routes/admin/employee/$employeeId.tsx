import { createFileRoute, redirect } from "@tanstack/react-router";
import { checkUserSession } from "#/server/user.session";
import { getEmployeeByIdFn } from "#/server/get.employee.by.id";
import { getEmployeeAttendanceFn } from "#/server/get.employee.attendance";
import { getEmployeeMonthlySalaryFn } from "#/server/get.employee.monthly.salaryFn";
import { AdminCalendar } from "../../../../components/Calender";

export const Route = createFileRoute("/admin/employee/$employeeId")({
  beforeLoad: async ({ params }) => {
    const session = await checkUserSession();

    if (!session.authenticated) {
      throw redirect({ to: "/admin/login" });
    }

    if (session.user.role !== "admin") {
      if (session.user.role === "semi_admin") {
        throw redirect({ to: "/semi-admin" });
      }

      if (session.user.role === "employee") {
        throw redirect({ to: "/employee" });
      }
    }

    const employee = await getEmployeeByIdFn({
      data: { employeeId: params.employeeId },
    });
    if (!employee) {
      return {
        employee: null,
        attendance: [],
        monthlySalaries: [],
      };
    }
    const [attendance, monthlySalaries] = await Promise.all([
      getEmployeeAttendanceFn({
        data: {
          employeeId: params.employeeId,
        }
      }),
      getEmployeeMonthlySalaryFn({
        data: {
          employeeId: params.employeeId,
        }
      }),
    ]);

    return {
      employee,
      attendance,
      monthlySalaries,
    }
  },

  component: RouteComponent,
});

function RouteComponent() {
  const { employee, attendance, monthlySalaries } = Route.useRouteContext();

  if (!employee) {
    return <div>Employee not found</div>;
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">
          {employee.employeeName}
        </h1>
        <p className="text-sm text-neutral-500">
          {employee.employeeId}
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Attendance History
        </h2>

        {attendance.length === 0 ? (
          <p className="text-sm text-neutral-500">
            No attendance records found.
          </p>
        ) : (
          attendance.map((record: any) => (
            <div
              key={record._id.toString()}
              className="rounded-xl border p-4 space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-medium">
                  {record.workDate}
                </h3>

                <span className="text-sm capitalize">
                  {record.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-neutral-500">
                    Check in
                  </p>
                  <p>
                    {record.checkIn
                      ? new Date(record.checkIn).toLocaleTimeString(
                        "en-IN",
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                          timeZone: "Asia/Kolkata",
                        }
                      )
                      : "--"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Check out
                  </p>
                  <p>
                    {record.checkOut
                      ? new Date(record.checkOut).toLocaleTimeString(
                        "en-IN",
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                          timeZone: "Asia/Kolkata",
                        }
                      )
                      : "--"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Working duration
                  </p>
                  <p>
                    {record.workingDuration?.hours ?? 0}h{" "}
                    {record.workingDuration?.minutes ?? 0}m
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Daily salary
                  </p>
                  <p>₹{record.salary?.dailySalary ?? 0}</p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Payable amount
                  </p>
                  <p>₹{record.salary?.payableAmount ?? 0}</p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Payable percentage
                  </p>
                  <p>{record.salary?.payablePercentage ?? 0}%</p>
                </div>
              </div>
              <section className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold">Monthly Salary History</h2>
                  <p className="text-sm text-neutral-500">
                    Monthly salary and deduction records.
                  </p>
                </div>

                {monthlySalaries.length === 0 ? (
                  <div className="rounded-xl border p-6 text-center">
                    <p className="text-sm text-neutral-500">
                      No salary records found.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {monthlySalaries.map((salary: any) => (
                      <div
                        key={String(salary._id)}
                        className="space-y-5 rounded-xl border p-5"
                      >
                        {/* Month */}
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-semibold">
                              {new Date(`${salary.month}-01T00:00:00`).toLocaleDateString(
                                "en-IN",
                                {
                                  month: "long",
                                  year: "numeric",
                                },
                              )}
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
                            <p className="text-xs text-neutral-500">Monthly Salary</p>
                            <p className="text-lg font-semibold">
                              ₹{(salary.monthlySalary ?? 0).toLocaleString("en-IN")}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-neutral-500">Remaining Salary</p>
                            <p className="text-lg font-semibold">
                              ₹{(salary.remainingSalary ?? 0).toLocaleString("en-IN")}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-neutral-500">Total Deductions</p>
                            <p className="font-medium">
                              ₹{(salary.totalDeductionAmount ?? 0).toLocaleString("en-IN")}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-neutral-500">Grace Days</p>
                            <p className="font-medium">
                              {salary.graceDaysUsed ?? 0} / {salary.graceDaysAllowed ?? 0}
                            </p>
                          </div>
                        </div>

                        {/* Deduction history */}
                        <div className="space-y-3 border-t pt-4">
                          <h4 className="text-sm font-semibold">Deduction History</h4>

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
                                  <p className="font-medium">{deduction.workDate}</p>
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
              {record.attendanceImage?.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {record.attendanceImage.map((image: any) => (
                    <img
                      key={image._id.toString()}
                      src={image.url}
                      alt="Attendance verification"
                      className="h-24 w-24 rounded-lg object-cover"
                    />
                  ))}
                </div>
              )}
              <AdminCalendar onSearch={(workDate)=>console.log(workDate)
              }/>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
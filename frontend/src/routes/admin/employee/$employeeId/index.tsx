import { getEmployeeAttendanceFn } from "#/server/get.employee.attendance";
import { getEmployeeByIdFn } from "#/server/get.employee.by.id";
import { getEmployeeMonthlySalaryFn } from "#/server/get.employee.monthly.salaryFn";
import { checkUserSession } from "#/server/user.session";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { formatDate } from "../../../../../helpers/formatDate";

export const Route = createFileRoute("/admin/employee/$employeeId/")({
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
  const { employee, attendance } = Route.useRouteContext();

  if (!employee) {
    return <div className="text-center text-2xl inline-flex min-h-screen justify-center items-center w-full">Employee not found. Make sure you have entered correct ID</div>;
  }

  return (
    <div className="space-y-6 p-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">
          {employee.employeeName}
        </h1>
        <p className="text-sm text-neutral-500">
          {employee.employeeId}
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-center">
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
              className="border-b dark:border-white/20 p-4 space-y-4"
            >
              <div>
                <h1>Work Date</h1>
              <div className="flex justify-between items-center mt-2">
                <h3 className="font-medium">
                  {
                    formatDate(record.workDate)
                  }
                </h3>

                <span className="text-sm capitalize">
                  {record.status}
                </span>
              </div>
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
              </div>

              {record.attendanceImage?.length > 0 && (
                <div className="flex justify-center md:justify-start mt-10">
                  {record.attendanceImage.map((image: any) => (
                    <img
                      key={image._id.toString()}
                      src={image.url}
                      alt="Attendance verification"
                      className="h-52 w-2h-52  object-cover aspect-square border border-neutral-500"
                    />
                  ))}
                </div>
              )}
            </div>
          
          ))
        )}
      </section>
    </div>
  );
}
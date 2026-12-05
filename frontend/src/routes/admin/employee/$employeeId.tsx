import { createFileRoute, redirect } from "@tanstack/react-router";
import { checkUserSession } from "#/server/user.session";
import { getEmployeeByIdFn } from "#/server/get.employee.by.id";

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

    return { employee };
  },

  component: RouteComponent,
});

function RouteComponent() {
  const { employee } = Route.useRouteContext();

  if (!employee) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-lg font-semibold">Employee not found</h2>
        <p className="text-sm text-neutral-500">
          The employee you're looking for doesn't exist.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1>{employee.employeeName}</h1>
      <p>{employee.employeeId}</p>
    </div>
  );
}
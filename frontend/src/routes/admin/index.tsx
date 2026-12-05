import { getAllEmployeesFn } from '#/server/get.all.employees.list';
import { checkUserSession } from '#/server/user.session';
import { createFileRoute, redirect } from '@tanstack/react-router'
import Admin from '../../../components/admin';
export const Route = createFileRoute("/admin/")({
  component: RouteComponent,

  beforeLoad: async () => {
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

    const employees = await getAllEmployeesFn();

    return {
      employees,
      user: session.user,
    };
  },
});

function RouteComponent() {
  const { user } = Route.useRouteContext();
  return <Admin user={user} />;
}
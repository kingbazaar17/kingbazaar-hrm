import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { checkUserSession } from "#/server/user.session";

export const Route = createFileRoute("/admin")({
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

    return { user: session.user };
  },

  component: () => <Outlet />,
});
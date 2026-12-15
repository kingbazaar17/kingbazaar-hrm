import { checkUserSession } from "#/server/user.session";
import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/admin")({
    beforeLoad :  async () =>{
      const session = await checkUserSession();
      return {
        user : session.user,
      }
    },
  component: () => <Outlet />,
});
import { checkUserSession } from "#/server/user.session";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AdminSidebarList } from "../../../helpers/admin.sidebar";
import { Sidebar } from "../../../components/sidebar";
export const Route = createFileRoute("/admin")({
    beforeLoad :  async () =>{
      const session = await checkUserSession();
      return {
        session,
        user : session.user,
      }
    },
  component: RouteComponent,
});

function RouteComponent(){
  const {session} = Route.useRouteContext();
  const authenticated : boolean = session.authenticated;
  return (
    <>
      {
        authenticated && <Sidebar title="Admin Panel" sections={AdminSidebarList}/>
      }
      <Outlet/>
    </>
  )
}
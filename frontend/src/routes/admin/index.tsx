import { createFileRoute, redirect } from '@tanstack/react-router'
import Admin from '../../../components/admin';
import { checkUserSession } from '#/server/user.session';

export const Route = createFileRoute('/admin/')({
  beforeLoad :  async () =>{
    const session = await checkUserSession();
    if(!session.authenticated)
    {
      throw redirect({to : "/admin/login"})
    }
    if(session.user.role === "admin")
    {
      throw redirect({to : "/admin"});
    }
    if(session.user.role === "employee")
    {
      throw redirect({to : "/employee"});
    }
  },
  component: RouteComponent,
})
function RouteComponent() {
 const { user } = Route.useRouteContext();
  return <Admin user={user} />;
}

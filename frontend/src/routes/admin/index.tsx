import { createFileRoute, redirect } from '@tanstack/react-router'
import Admin from '../../../components/admin';
import { checkUserSession } from '#/server/user.session';
import { getAllEmployeesFn } from '#/server/get.all.employees.list';

export const Route = createFileRoute('/admin/')({
  beforeLoad :  async () =>{
    const session = await checkUserSession();
    if(!session.authenticated)
    {
      throw redirect({to : "/admin/login"})
    }
    if(session.user.role === "employee")
    {
      throw redirect({to : "/employee"});
    }
    if(session.user.role === "semi_admin")
    {
      throw redirect({to : "/semi-admin"});
    }
    const employees = await getAllEmployeesFn();
    return {
      user : session.user,
      employees,
    }
  },
  component: RouteComponent,
})
function RouteComponent() {
 const { user } = Route.useRouteContext();
  return <Admin user={user} />;
}

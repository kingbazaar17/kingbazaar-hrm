import { createFileRoute, redirect } from '@tanstack/react-router'
import EmployeeCrud from '../../../../components/adminStuff/employee.crud'
import { checkUserSession } from '#/server/user.session';
export const Route = createFileRoute('/admin/emp-crud/')({
    beforeLoad : async () =>{
    const session = await checkUserSession();
    if(!session.authenticated)
    {
      throw redirect({to : "/admin/login"});
    }
    if(session.user.role != "admin" && !session.authenticated)
    {
      throw redirect({ to : "/admin/login"})
    }
    },
  component: EmployeeCrud,
})

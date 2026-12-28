import { createFileRoute, redirect } from '@tanstack/react-router'
import GetAllEmployeeList from '../../../../components/adminStuff/get.all.employee.list'
import { checkUserSession } from '#/server/user.session';
export const Route = createFileRoute('/admin/employee/')({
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
  component: GetAllEmployeeList,
})
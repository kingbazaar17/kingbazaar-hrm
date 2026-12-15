import { getAllEmployeesFn } from '#/server/get.all.employees.list';
import { checkUserSession } from '#/server/user.session';
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
export const Route = createFileRoute('/admin/emp-monthly')({
    beforeLoad : async () =>{
      const session = await checkUserSession();
      const employees = await getAllEmployeesFn();
      if(session.authenticated)
      {
          if(session.user.role === "employee")
          {
              throw redirect({to : "/employee"})
          }
          if(session.user.role === "semi_admin")
          {
              throw redirect({to : "/semi-admin"})
          }
      }
      return {
          employees,
      }
    },
  component: Outlet,
})

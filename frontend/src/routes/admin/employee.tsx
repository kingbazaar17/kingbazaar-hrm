import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { checkUserSession } from '#/server/user.session'
import { getAllEmployeesFn } from '#/server/get.all.employees.list';
export const Route = createFileRoute('/admin/employee')({
  beforeLoad : async () =>{
    const session = await checkUserSession();
    const employees = await getAllEmployeesFn();
    if(session.authenticated)
    {
        if(session.user.role === "employee")
        {
            throw redirect({to : "/employee"})
        }
    }
    return {
        employees,
    }
  },
  component: Outlet,
})


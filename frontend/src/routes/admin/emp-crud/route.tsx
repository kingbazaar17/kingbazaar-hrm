import { checkUserSession } from '#/server/user.session'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
export const Route = createFileRoute('/admin/emp-crud')({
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
  component: Outlet,
})

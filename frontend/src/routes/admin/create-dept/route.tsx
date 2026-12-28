import { checkUserSession } from '#/server/user.session'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/create-dept')({
  beforeLoad : async () =>{
    const session = await checkUserSession();
    if(!session.authenticated)
    {
      throw redirect({to : "/admin/login"});
    }
    if(session.user.role !== "admin" && !session.authenticated)
    {
      throw redirect ({to : "/admin/login"})
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/create-dept"!</div>
}

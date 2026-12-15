import { checkUserSession } from '#/server/user.session';
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/employee')({
  component: RouteComponent,
    beforeLoad: async () => {
    const session = await checkUserSession();
    return {
      user: session.user,
    };
  }
})

function RouteComponent() {
  return <Outlet/>
}

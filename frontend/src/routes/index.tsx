import { createFileRoute, redirect } from '@tanstack/react-router'
import LoginBeforeAuth from '../../components/login.before.auth'
import { checkUserSession } from '#/server/user.session';

export const Route = createFileRoute('/')({
  head : ()=>(
    {
      meta : [
        {
          title : "King Bazar HRM",
        },
        {
          name : "description",
          content : "This is kingbazar hrm"
        }
      ]
    }
  ),
  beforeLoad: async () => {
    const session = await checkUserSession();

    if (!session.authenticated) {
      return;
    }
    switch (session.user.role) {
      case "admin":
        throw redirect({ to: "/admin" });

      case "semi_admin":
        throw redirect({ to: "/semi-admin" });

      case "employee":
        throw redirect({ to: "/employee" });
    }
  },
  component: Home
 })

function Home() {
  return <LoginBeforeAuth/>
}

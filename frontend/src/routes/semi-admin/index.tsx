import { checkUserSession } from '#/server/user.session';
import { createFileRoute, redirect } from '@tanstack/react-router'
import { LogoutButton } from '../../../components/logout.button';

export const Route = createFileRoute('/semi-admin/')({
    beforeLoad: async () => {
        const session = await checkUserSession();
        if (!session.authenticated) {
            throw redirect({ to: "/semi-admin/login" })
        }
        if(session.user.role === "admin")
        {
            throw redirect({to : "/admin"});
        }
        if(session.user.role === "employee")
        {
            throw redirect({to : "/employee"});
        }
        return {
            user : session.user
        }
    },
    component: RouteComponent,
})

function RouteComponent() {
    const {user} = Route.useRouteContext();
    return <LogoutButton user={user}/>
}

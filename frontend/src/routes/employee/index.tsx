import { checkUserSession } from '#/server/user.session';
import { createFileRoute, redirect } from '@tanstack/react-router';
import AttendancePage from '../../../components/attendance.page';
import { LogoutButton } from '../../../components/logout.button';
import AttendanceTimer from '../../../components/attendance.timer';
import EmployeeProfile from '../../../components/employee.profile';

export const Route = createFileRoute('/employee/')({
    beforeLoad: async () => {
        const session = await checkUserSession();
        console.log("Session", session);

        if (!session.authenticated) {
            throw redirect({ to: "/employee/login" });
        }
        if (session.user.role === "admin") {
            throw redirect({ to: "/admin" });
        }
        if (session.user.role === "semi_admin") {
            throw redirect({ to: "/semi-admin" });
        }
        return {
            user: session.user
        }
    },
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <main>
            <AttendancePage />
            <AttendanceTimer />
            <EmployeeProfile />
            <div className='w-2xl'>
                <LogoutButton />
            </div>
        </main>
    )
}

import { checkUserSession } from '#/server/user.session';
import { createFileRoute, redirect } from '@tanstack/react-router';
import AttendancePage from '../../../components/attendance.page';
import EmployeeProfile from '../../../components/employee.profile';
import { checkAttendanceFn } from '#/server/checkAttendanceFn';
import { Sidebar } from '../../../components/sidebar';
import { EmployeeSidebarList } from '../../../helpers/employee.sidebar.items';
export const Route = createFileRoute('/employee/')({
    head: ({match}) => ({
        meta: [
            {
                title: `${match.context.user.employeeName} | Employee`
            }
        ]
    }),
    beforeLoad: async () => {
        const session = await checkUserSession();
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
    loader: async () => {
        try {
            const result = await checkAttendanceFn();
            return {
                hasAttendance: result.hasAttendance,
            }
        }
        catch {

        }
    },
    component: RouteComponent,
})

function RouteComponent() {
    const {user} = Route.useRouteContext();
    const name = user.employeeName;
    return (
        <main>
            <Sidebar title={`${name} Panel`} sections={EmployeeSidebarList} />
            <AttendancePage />
            <EmployeeProfile />
        </main>
    )
}

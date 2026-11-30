import { checkUserSession } from '#/server/user.session';
import { createFileRoute, redirect } from '@tanstack/react-router';
import AttendancePage from '../../../components/attendance.page';
import { LogoutButton } from '../../../components/logout.button';
import AttendanceTimer from '../../../components/attendance.timer';
import { useState } from 'react';

export const Route = createFileRoute('/employee/')({
    beforeLoad: async () => {
    const session = await checkUserSession();
    if(!session.authenticated)
    {
        throw redirect({to : "/employee/login"});
    }
    if(session.user.role === "admin")
    {
        throw redirect({to : "/admin"});
    }
    if(session.user.role === "semi_admin")
    {
        throw redirect({to : "/semi-admin"});
    }
    },
    component: RouteComponent,
})

function RouteComponent() {
    const [countdownEndsAt, setCountdownEndsAt] = useState<string | null>(null);
    return (
        <main>
            <div className='w-40'>
                <AttendancePage/>
                <LogoutButton/>
            </div>
        </main>
    )
}

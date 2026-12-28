import { checkUserSession } from '#/server/user.session'
import { createFileRoute, redirect } from '@tanstack/react-router'
import EmployeeSalary from '../../../components/employee.salary';
export const Route = createFileRoute('/employee/salary')({
    beforeLoad: async () => {
        const session = await checkUserSession();
        if (!session.authenticated) {
            throw redirect({ to: "/employee/login" });
        }
        if(session.user.role != "employee")
        {
            throw redirect({to : "/employee/login"});
        }
        return {
            user : session.user,
        }
    },
    component: EmployeeSalary,
})


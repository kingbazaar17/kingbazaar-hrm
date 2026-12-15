import { checkUserSession } from '#/server/user.session'
import { createFileRoute, redirect } from '@tanstack/react-router'
import EmployeeSalary from '../../../components/employee.salary';
export const Route = createFileRoute('/employee/salary')({
    component: EmployeeSalary,
    beforeLoad: async () => {
        const session = await checkUserSession();
        if(!session) return null;
        if (!session.authenticated) {
            throw redirect({ to: "/employee/login" });
        }
        if(session.user.role != "employee")
        {
            throw redirect({to : "/employee/login"});
        }
    }
})


import { checkUserSession } from '#/server/user.session'
import { createFileRoute, redirect } from '@tanstack/react-router'
import ApplyLeave from '../../../../components/ApplyLeave';
import { getLeaveSettingsServerFn } from '#/server/get.leave.settings.serverFn';
export const Route = createFileRoute('/employee/apply-leave')({
  beforeLoad : async () =>{
   const session = await checkUserSession();
   if(!session.authenticated || session.user.role != "employee")
   {
    throw redirect({to : "/employee/login"});
   }
  },
  loader : async () =>{
    const result = await getLeaveSettingsServerFn();
    return result;
  },
  component: ApplyLeave,
})


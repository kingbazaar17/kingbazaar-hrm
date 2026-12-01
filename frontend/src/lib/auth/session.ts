import { getCookie } from "@tanstack/react-start/server";
import { connectDB } from "#/db/mongodb";
import EmployeesModel from "#/models/employee.model"; 
import { verifyAccessToken } from "./jwt";
import type { UserPresence, UserRole, UserStatus } from "../../../types/UserType";
import { ACCESS_COOKIE } from "../../../helpers/access.cookie";
export async function getSessionUser() {
    const token = getCookie(ACCESS_COOKIE);
    if (!token) return null;
    const _id =verifyAccessToken(token);
    if(!_id) return null;
    await connectDB();
    const user = await EmployeesModel.findById(_id).select("_id name employeeId role status presence");
    if(!user || user.status !== "active")
    {
        return null;
    }
    return {
        _id : String(user._id.toString()) as string,
        employeeName : user.employeeName as string,
        employeeId : user.employeeId as string,
        role : user.role as UserRole,
        status : user.status as UserStatus,
        presence : user.presence as UserPresence,
    }
}

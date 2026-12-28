
import { createServerFn } from "@tanstack/react-start";
import { checkUserSession } from "./user.session";
import { BACKEND_URL } from "../../helpers/env.provider";
import type { AttendanceLogoutType } from "../../types/Attendance.Logout.Type";
export const employeeAttendanceLogout = createServerFn({
    method: "POST",
}).handler(async () => {

    const session = await checkUserSession();

    if (!session.authenticated || session.user.role !== "employee") {
        throw new Error("Unauthorized");
    }

    const response = await fetch(
        `${BACKEND_URL}/employee/logout/attendance`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // Add your existing JWT authorization header here.
            },
            body: JSON.stringify({
                employeeId: session.user.employeeId,
            }),
        }
    );

    const result : AttendanceLogoutType = await response.json() as AttendanceLogoutType;

    if (!response.ok) {
        throw new Error(result.message || "Unable to logout");
    }
console.log(result);

    return result as AttendanceLogoutType;
});

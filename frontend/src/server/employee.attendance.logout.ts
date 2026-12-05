
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { checkUserSession } from "./user.session";
import { BACKEND_URL } from "../../helpers/env.provider";
export const employeeAttendanceLogout = createServerFn({
    method: "POST",
})
.validator(
    z.object({
        logoutType: z.literal("emergency").optional(),
        emergencyReason: z.string().trim().min(3).max(500).optional(),
    }).refine(
        (data) =>
            data.logoutType !== "emergency" ||
            !!data.emergencyReason,
        {
            message: "Emergency reason is required",
            path: ["emergencyReason"],
        }
    )
).handler(async ({ data }) => {

    const session = await checkUserSession();

    if (!session.authenticated || session.user.role !== "employee") {
        throw new Error("Unauthorized");
    }

    const response = await fetch(
        `${BACKEND_URL}/employee/logout`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // Add your existing JWT authorization header here.
            },
            body: JSON.stringify({
                employeeId: session.user.employeeId,
                logoutType: data.logoutType,
                emergencyReason : data.emergencyReason,
            }),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Unable to logout");
    }

    return result;
});

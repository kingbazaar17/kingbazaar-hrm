import { createServerFn } from "@tanstack/react-start";
import { checkUserSession } from "./user.session";
import { BACKEND_URL } from "../../helpers/env.provider";
export const checkAttendanceFn = createServerFn({ method: "GET" })
  .handler(async () => {
    const session = await checkUserSession();

    if (
      !session.authenticated ||
      session.accountType !== "employee" ||
      !session.user?.employeeId
    ) {
      throw new Error("Employee login required");
    }

    const response = await fetch(
      `${BACKEND_URL}/api/attendance/today/${session.user.employeeId}`
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to check attendance");
    }

    return {
      hasAttendance: result.hasAttendance as boolean,
    };
  });
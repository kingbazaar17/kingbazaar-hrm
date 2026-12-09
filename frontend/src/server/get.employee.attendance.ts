import { createServerFn } from "@tanstack/react-start";
import { BACKEND_URL } from "../../helpers/env.provider";
export const getEmployeeAttendanceFn = createServerFn({
  method: "GET",
})
  .validator((data: { employeeId: string }) => data)
  .handler(async ({ data }) => {
    const response = await fetch(
      `${BACKEND_URL}/api/admin/get-employee-attendance/${data.employeeId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error("Failed to fetch employee attendance");
    }

    const result = await response.json();

    return result.attendance;
  });
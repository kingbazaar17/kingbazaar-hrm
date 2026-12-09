import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { BACKEND_URL } from "../../helpers/env.provider";
export const getEmployeeMonthlySalaryFn = createServerFn({
  method: "GET",
}).validator((data: { employeeId: string }) => data)
  .handler(async ({ data }) => {
    const cookie = getRequestHeader("cookie");

    const response = await fetch(
      `${BACKEND_URL}/api/admin/get-employee-monthly-salary/${encodeURIComponent(data.employeeId)}`,
      {
        method: "GET",
        headers: {
          Cookie: cookie ?? "",
        },
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Failed to fetch monthly salary",
      );
    }

    return result.salaries;
  });
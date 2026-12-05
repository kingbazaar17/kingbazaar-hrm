import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { BACKEND_URL } from "../../helpers/env.provider";

export const getEmployeeByIdFn = createServerFn({
  method: "GET",
})
  .validator((data: { employeeId: string }) => data)
  .handler(async ({ data }) => {
    const response = await fetch(
      `${BACKEND_URL}/api/admin/get-employee/${encodeURIComponent(data.employeeId)}`,
      {
        headers: {
          Cookie: getRequestHeader("cookie") ?? "",
        },
      }
    );

    if (response.status === 404) return null;

    if (!response.ok) {
      throw new Error("Failed to fetch employee");
    }

    const result = await response.json();
    return result.data;
  });
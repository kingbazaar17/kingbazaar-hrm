
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { BACKEND_URL } from "../../helpers/env.provider";
export const getAllEmployeesFn = createServerFn({
  method: "GET",
}).handler(async () => {
  const response = await fetch(
    `${BACKEND_URL}/api/admin/get-all-employees-list`,
    {
      method: "GET",
      headers: {
        Cookie: getRequestHeader("cookie") ?? "",
      },
    }
  );
  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }
  const result = await response.json();
  console.log("Result in get all employees list", result);
  console.log(result.data);

  return result.data;
});

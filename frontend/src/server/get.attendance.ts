
import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

import { ACCESS_COOKIE } from "../../helpers/access.cookie";
import { verifyAccessToken } from "#/lib/auth/jwt";
import { connectDB } from "#/db/mongodb";
import EmployeeModel from "#/models/employee.model";
import { BACKEND_URL } from "../../helpers/env.provider";

export const getTodayAttendanceFn = createServerFn({
  method: "GET",
}).handler(async () => {
  const token = getCookie(ACCESS_COOKIE);

  if (!token) {
    throw new Error("Employee login required");
  }

  const employeeMongoId = verifyAccessToken(token);

  if (!employeeMongoId) {
    throw new Error("Invalid session");
  }

  await connectDB();

  const employee = await EmployeeModel.findOne({
    _id: employeeMongoId,
    status: "active",
  }).select("employeeId role");

  if (!employee || employee.role !== "employee") {
    throw new Error("Employee login required");
  }

  if (!employee.employeeId) {
    throw new Error("Employee ID missing");
  }

  try {
    const response = await fetch(
      `${BACKEND_URL}/api/attendance/today/${encodeURIComponent(employee.employeeId)}`,
      {
        method: "GET",
        signal: AbortSignal.timeout(10000),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Attendance API error:", response.status, result);

      throw new Error(
        result.message || "Unable to load attendance"
      );
    }

    return result;
  } catch (error) {
    console.error("Attendance server function error:", error);

    if (error instanceof Error && error.name === "TimeoutError") {
      throw new Error("Attendance backend request timed out");
    }

    if (error instanceof Error && error.name === "TypeError") {
      throw new Error("Unable to connect to attendance backend");
    }

    throw error;
  }
});

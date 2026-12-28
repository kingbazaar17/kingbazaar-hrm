import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { ACCESS_COOKIE } from "../../helpers/access.cookie";
import { verifyAccessToken } from "#/lib/auth/jwt";
import { connectDB } from "#/db/mongodb";
import EmployeeModel from "#/models/employee.model";
import { BACKEND_URL } from "../../helpers/env.provider";

export const captureAttendanceFn = createServerFn({ method: "POST" })
  .validator((data: FormData) => data)
  .handler(async ({ data }) => {
    const token = getCookie(ACCESS_COOKIE);

    if (!token) {
      throw new Error("Employee login required");
    }

    const employeeId = verifyAccessToken(token);

    if (!employeeId) {
      throw new Error("Invalid session");
    }

    await connectDB();

    const employee = await EmployeeModel.findOne({
      _id: employeeId,
      status: "active",
    }).select("_id employeeId role");

    if (!employee || employee.role !== "employee") {
      throw new Error("Employee login required");
    }

    const photo = data.get("photo");

    if (!(photo instanceof File) || photo.size === 0) {
      throw new Error("Attendance photo is required");
    }

    const extensionMap: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };

    const extension = extensionMap[photo.type];

    if (!extension) {
      throw new Error("Unsupported image format");
    }

    const formData = new FormData();

    formData.append(
      "photo",
      photo,
      `attendance.${extension}`
    );

    formData.append("employeeId", employee.employeeId as string);

    const response = await fetch(
      `${BACKEND_URL}/capture`,
      {
        method: "POST",
        body: formData,
        signal: AbortSignal.timeout(30000),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Attendance failed");
    }

    return result;
  });
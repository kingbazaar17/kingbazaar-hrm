import { createServerFn } from "@tanstack/react-start";
import { connectDB } from "#/db/mongodb";
import EmployeeModel from "#/models/employee.model"; "#/models/employee.model";
import { verifyPassword } from "#/lib/auth/password";
import { signAccessToken } from "#/lib/auth/jwt";
import { setCookie } from "@tanstack/react-start/server";
import { ACCESS_COOKIE } from "../../helpers/access.cookie";
export const employeeLogin = createServerFn({ method: "POST" })
  .validator((data: { employeeId: string; password: string }) => data)
  .handler(async ({ data }) => {
    const employeeId = data.employeeId.trim();
    await connectDB();
    const user = await EmployeeModel.findOne({
      employeeId,
      role: "employee",
      status: "active",
    }).select("+password");
    const employee = await EmployeeModel.findOne({ employeeId }).lean();
    console.log("FOUND BY ID:", employee);
    if (!user) {
      throw new Error("Invalid employee ID or password");
    }
    const isValid = await verifyPassword(user.password as string, data.password);
    if (!isValid) {
      throw new Error("Password verification failed");
    }

    const token = signAccessToken(user._id.toString());

    setCookie(ACCESS_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return { success: true };
  });
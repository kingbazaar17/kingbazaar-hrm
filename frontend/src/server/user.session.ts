import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { connectDB } from "#/db/mongodb";
import EmployeeModel from "#/models/employee.model";
import AdminModel from "#/models/admin.model";
import { verifyAccessToken } from "#/lib/auth/jwt";
import { ACCESS_COOKIE } from "../../helpers/access.cookie";
export const checkUserSession = createServerFn({ method: "GET" })
  .handler(async () => {
    const token = getCookie(ACCESS_COOKIE);

    if (!token) {
      return { authenticated: false as const };
    }

    const _id = verifyAccessToken(token);

    if (!_id) {
      return { authenticated: false as const };
    }

    await connectDB();

    // Check admin first
    const admin = await AdminModel.findOne({
      _id,
      status: "active",
    })
      .select("_id name username role status")
      .lean();

    if (admin) {
      return {
        authenticated: true as const,
        accountType: "admin" as const,
        user: {
          _id: admin._id.toString(),
          name: admin.name,
          username: admin.username,
          role: admin.role,
        },
      };
    }

    // Otherwise check employee
    const employee = await EmployeeModel.findOne({
      _id,
      status: "active",
    })
      .select("_id employeeName employeeId category status employeeSalary presence createdAt updatedAt")
      .lean();

    if (employee) {
      return {
        authenticated: true as const,
        accountType: "employee" as const,
        user: {
          _id: employee._id.toString(),
          employeeName: employee.employeeName,
          employeeId: employee.employeeId,
          employeeSalary : employee.employeeSalary,
          presence : employee.presence,
          status : employee.status,
          category: employee.category,
          createdAt : employee.createdAt,
          updatedAt : employee.updatedAt,
          role: "employee" as const,
        },
      };
    }

    return { authenticated: false as const };
  });
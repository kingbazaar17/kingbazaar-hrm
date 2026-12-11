
import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { connectDB } from "#/db/mongodb";
import EmployeeModel from "#/models/employee.model";
import AdminModel from "#/models/admin.model";
import { verifyAccessToken } from "#/lib/auth/jwt";
import { ACCESS_COOKIE } from "../../helpers/access.cookie";
import { BACKEND_URL } from "../../helpers/env.provider";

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

    // Check employee
    const employee = await EmployeeModel.findOne({
      _id,
      status: "active",
    })
      .select(
        "_id employeeName employeeId category status employeeSalary presence createdAt updatedAt"
      )
      .lean();

    if (!employee) {
      return { authenticated: false as const };
    }

    // Current month (Asia/Kolkata)
    const currentMonth = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
    }).format(new Date());

    // Default salary values
    let dailySalary: number | null = null;
    let totalWorkingDays: number | null = null;
    let remainingSalary: number | null = null;
    let totalDeductionAmount : number | null = null;
    let payableSalary : number | null = null;
    let daysWorked : number | null = null;
    // Fetch salary from Express backend
    try {
      const salaryResponse = await fetch(
        `${BACKEND_URL}/api/admin/get-employee-monthly-salary/${encodeURIComponent(employee.employeeId!)}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal: AbortSignal.timeout(5000),
        }
      );

      if (salaryResponse.ok) {
        const salaryData = await salaryResponse.json();

        if (salaryData?.success && Array.isArray(salaryData.salaries)) {
          const currentSalary = salaryData.salaries.find(
            (salary: { month: string }) =>
              salary.month === currentMonth
          );

          if (currentSalary) {
            dailySalary = currentSalary.dailySalary ?? null;
            totalWorkingDays = currentSalary.totalWorkingDays ?? null;
            remainingSalary = currentSalary.remainingSalary ?? null;
            totalDeductionAmount = currentSalary.totalDeductionAmount ?? null;
            payableSalary = currentSalary.payableSalary ?? null;
            daysWorked = currentSalary.daysWorked ?? null;
          }
        }
      }
    } catch (error) {
      console.error("Employee salary fetch failed:", error);
    }

    return {
      authenticated: true as const,
      accountType: "employee" as const,
      user: {
        _id: employee._id.toString(),
        employeeName: employee.employeeName,
        employeeId: employee.employeeId,
        employeeSalary: employee.employeeSalary,
        dailySalary,
        totalWorkingDays,
        daysWorked,
        remainingSalary,
        payableSalary,
        totalDeductionAmount,
        presence: employee.presence,
        status: employee.status,
        category: employee.category,
        createdAt: employee.createdAt,
        updatedAt: employee.updatedAt,
        role: "employee" as const,
      },
    };
  });

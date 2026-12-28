import type { Request, Response } from "express";
import connectDB from "../utils/db";
import { MonthlySalary } from "../model/monthly.salary.model"; 
export const getEmployeeMonthlySalaryController = async (
  req: Request,
  res: Response,
) => {
  try {
    await connectDB();

    const { employeeId } = req.params;
console.log("emp id in salary lol is ", employeeId);

    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: "Employee ID is required",
      });
    }

    const salaries = await MonthlySalary.find({ employeeId })
      .sort({ month: -1 })
      .lean();
    return res.status(200).json({
      success: true,
      salaries,
    });
  } catch (error) {
    console.error("Get employee monthly salary error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch monthly salary history",
    });
  }
};
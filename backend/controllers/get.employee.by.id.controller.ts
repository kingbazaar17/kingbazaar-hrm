import type { Request, Response } from "express";
import EmployeeModel from "../model/employee.model";
import connectDB from "../utils/db";

export const getEmployeeById = async (
  req: Request,
  res: Response
) => {
  try {
    await connectDB();

    const employeeId = String(req.params.employeeId).toUpperCase().trim();
    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: "Employee ID is required",
      });
    }

    const employee = await EmployeeModel.findOne({
      employeeId,
    }).lean();

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    console.error("Get employee by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
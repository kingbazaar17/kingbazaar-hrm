import type { Request, Response } from "express";
import { Attendance } from "../model/attendance.model";
import connectDB from "../utils/db";
export const getEmployeeAttendanceController = async (
  req: Request,
  res: Response,
) => {
  try {
    await connectDB();

    const { employeeId } = req.params;

    const attendance = await Attendance.find({
      employeeId,
    })
      .sort({ workDate: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      attendance,
    });
  } catch (error) {
    console.error("Get employee attendance error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch employee attendance",
    });
  }
};
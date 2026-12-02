import type { Request, Response } from "express";
import { Attendance } from "../model/attendance.model";
import { getWorkDate } from "../helpers/getWorkDate";
import connectDB from "../utils/db";
export const getTodayAttendance = async (req: Request, res: Response) => {
  try {
    await connectDB();
    const { employeeId } = req.params;
    const workDate = getWorkDate(new Date()); // current workdate

    const attendance = await Attendance.findOne({
      employeeId,
      workDate,
    }).lean();

    if (!attendance) {
      return res.json({
        success: true,
        hasAttendance: false,
        data: null,
      });
    }

    const countdownEndsAt = attendance.checkOut ? null : new Date(
      new Date(attendance.checkIn!).getTime() + 8 * 60 * 60 * 1000
    );
    return res.json({
      success: true,
      hasAttendance: true,
      data: {
        checkIn: attendance.checkIn,
        countdownEndsAt,
        workingDuration : attendance.workingDuration ?? null,
        checkOut : attendance.checkOut ?? null,
        attendanceImage: attendance.attendanceImage,
        logoutType : attendance.logoutType,
        emergencyReason : attendance.emergencyReason,
      },
    });
  } catch (error) {
    console.error("Today's attendance error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve attendance",
    });
  }
};
import type { Request, Response } from "express";
import connectDB from "../utils/db";
import { getWorkDate } from "../helpers/getWorkDate";
import { Attendance } from "../model/attendance.model";
import { calculateWorkingDuration } from "../utils/working.duration";
import mongoose from "mongoose";
type Logout = {
    logoutType: "emergency" | undefined | "normal" | "early",
    employeeId: string,
    emergencyReason: string,

}
export const employeeAttendanceLogoutController = async (
    req: Request,
    res: Response,
) => {
    await connectDB();
    try {
        const { employeeId, logoutType, emergencyReason }: Logout = req.body;
        if (
            logoutType !== undefined &&
            logoutType !== "emergency"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid logout type",
            });
        }
        if (!employeeId || typeof employeeId !== "string") {
            return res.status(400).json({
                success: false,
                message: "Employee ID is required",
            });
        }
        const workDate = getWorkDate(new Date());

        const attendance = await Attendance.findOne({
            employeeId,
            workDate,
        });
        if (!attendance || !attendance.attendanceImage?.length) {
            return res.status(200).json({
                success: true,
                message: "No attendance captured. Logout allowed.",
                attendanceStatus: "not_started",
            });
        }
        if (!attendance || !attendance.checkIn) {
            return res.status(404).json({
                success: false,
                message: "Attendance record not found",
            });
        }

        if (attendance.checkOut) {
            return res.status(409).json({
                success: false,
                message: "Already logged out",
            });
        }

        const checkOut = new Date();

        const workingDuration = calculateWorkingDuration(
            attendance.checkIn,
            checkOut
        ); // this checks how much time did employee worked
        const finalLogoutType =
            logoutType === "emergency"
                ? "emergency"
                : workingDuration.totalSeconds >= 8 * 60 * 60
                    ? "normal"
                    : "early";
        attendance.checkOut = checkOut;
        attendance.logoutType = finalLogoutType;
        attendance.emergencyReason = emergencyReason;
        attendance.workingDuration = workingDuration;

        await attendance.save();

        return res.status(200).json({
            success: true,
            message: "Logout recorded successfully",
            data: {
                checkIn: attendance.checkIn,
                checkOut: attendance.checkOut,
                logoutType: attendance.logoutType,
                emergencyReason: attendance.emergencyReason,
                workingDuration: {
                    ...workingDuration,
                    formatted: `${workingDuration.hours} hours ${workingDuration.minutes} min ${workingDuration.seconds} sec`,
                },
            },
        });

    } catch (error) {
        console.error("Attendance logout error:", error);

        if (error instanceof mongoose.Error.ValidationError) {
            console.error("Validation errors:", error.errors);
        }

        return res.status(500).json({
            success: false,
            message: "Unable to record logout",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};

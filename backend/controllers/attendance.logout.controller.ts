
import type { Request, Response } from "express";
import connectDB from "../utils/db";
import { getWorkDate } from "../helpers/getWorkDate";
import { Attendance } from "../model/attendance.model";
import { calculateWorkingDuration } from "../utils/working.duration";
import mongoose from "mongoose";

type AttendanceLogoutRequest = {
    employeeId: string;
};

export const employeeAttendanceLogoutController = async (
    req: Request,
    res: Response,
) => {
    try {
        await connectDB();

        const { employeeId }: AttendanceLogoutRequest = req.body;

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
            return res.status(404).json({
                success: false,
                message: "No attendance record found for today",
            });
        }

        if (!attendance.checkIn) {
            return res.status(404).json({
                success: false,
                message: "Attendance check-in not found",
            });
        }

        if (attendance.checkOut) {
    return res.status(200).json({
        success: true,
        message: "Already logged out",
        data: {
            checkIn: attendance.checkIn,
            checkOut: attendance.checkOut,
            logoutType: attendance.logoutType,
            workingDuration: attendance.workingDuration,
        },
    });
}

        const checkOut = new Date();

        const workingDuration = calculateWorkingDuration(
            attendance.checkIn,
            checkOut,
        );

        const logoutType =
            workingDuration.totalSeconds >= 8 * 60 * 60
                ? "normal"
                : "early";

        attendance.checkOut = checkOut;
        attendance.logoutType = logoutType;
        attendance.workingDuration = workingDuration;

        await attendance.save();

        return res.status(200).json({
            success: true,
            message: "Attendance logout recorded successfully",
            data: {
                checkIn: attendance.checkIn,
                checkOut: attendance.checkOut,
                logoutType: attendance.logoutType,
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
            message: "Unable to record attendance logout",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};

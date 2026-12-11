
import type { Request, Response } from "express";
import { Attendance } from "../model/attendance.model";
import { MonthlySalary } from "../model/monthly.salary.model";
import { SalarySettings } from "../model/salary.settings.model";
import { fileTypeFromBuffer } from "file-type";
import imagekit from "../utils/imagekit";
import connectDB from "../utils/db";
import { getWorkDate } from "../helpers/getWorkDate";
import { initializeSalarySettings } from "../services/create.salary.settings";
import { calculateWorkingDays } from "../helpers/calculateWorkDays";
const getOfficeTime = (date: Date) => {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(date);

    const hour = Number(parts.find(p => p.type === "hour")?.value);
    const minute = Number(parts.find(p => p.type === "minute")?.value);

    return {
        time: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
        minutes: hour * 60 + minute,
    };
};

const timeToMinutes = (time: string) => {
    const [hour, minute] = time.split(":").map(Number);
    return hour! * 60 + minute!;
};

export const attendanceController = async (
    req: Request,
    res: Response,
) => {
    await connectDB();

    let uploadedFileId: string | undefined;
    let attendanceSaved = false;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Attendance photo is required",
            });
        }
        const { employeeId } = req.body;

        if (!employeeId || typeof employeeId !== "string") {
            return res.status(400).json({
                success: false,
                message: "Employee ID is required",
            });
        }

        // Validate actual image content
        const detectedType = await fileTypeFromBuffer(req.file.buffer);

        const allowedTypes: Record<string, string> = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
        };

        if (!detectedType || !allowedTypes[detectedType.mime]) {
            return res.status(400).json({
                success: false,
                message: "Invalid image content. Use JPEG, PNG or WEBP.",
            });
        }

        const capturedAt = new Date();
        const workDate = getWorkDate(capturedAt);
        const holidays: string[] = [];
        const month = workDate.slice(0, 7);
        const [year, monthNumber] = month.split("-").map(Number);
        const { workingDays } = calculateWorkingDays(
            year!,
            monthNumber!,
            holidays,
        );
        if (workingDays <= 0) {
            throw new Error("No working days available for this month");
        }
        const extension = allowedTypes[detectedType.mime];

        const fileName = `attendance-${employeeId}-${capturedAt.getTime()}.${extension}`;

        // Upload to ImageKit
        const uploadedImage = await imagekit.upload({
            file: req.file.buffer,
            fileName,
            folder: "/kingbazar/attendance",
            useUniqueFileName: true,
        });

        uploadedFileId = uploadedImage.fileId;

        const expiresAt = new Date(
            capturedAt.getTime() + 60 * 24 * 60 * 60 * 1000,
        );

        // Save attendance
        const attendance = await Attendance.findOneAndUpdate(
            {
                employeeId,
                workDate,
            },
            {
                $setOnInsert: {
                    employeeId,
                    workDate,
                    checkIn: capturedAt,
                    status: "present",
                },
                $push: {
                    attendanceImage: {
                        url: uploadedImage.url,
                        fileId: uploadedImage.fileId,
                        fileName,
                        mimeType: detectedType.mime,
                        capturedAt,
                        expiresAt,
                    },
                },
            },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
            },
        );

        attendanceSaved = true;

        // ----------------------------------
        // MONTHLY SALARY CALCULATION
        // ----------------------------------

        // Fetch employee salary from existing collection
        const employee = await Attendance.db
            .collection("employees")
            .findOne({
                employeeId: employeeId.toUpperCase().trim(),
                status: "active",
            });

        if (!employee) {
            throw new Error("Active employee not found");
        }

        const monthlySalaryAmount = employee.employeeSalary;

        if (
            typeof monthlySalaryAmount !== "number" ||
            !Number.isFinite(monthlySalaryAmount) ||
            monthlySalaryAmount < 0
        ) {
            throw new Error("Invalid employee salary");
        }

        await initializeSalarySettings();
        // Fetch admin deduction settings
        const settings = await SalarySettings.findOne();
        if (!settings) {
            throw new Error("Salary settings not configured");
        }
        const dailySalary = Number((monthlySalaryAmount / workingDays).toFixed(2));
        // Find or create monthly salary document
        const attendanceCount = await Attendance.countDocuments({
            employeeId,
            workDate: {
                $gte: `${month}-01`,
                $lte: `${month}-31`,
            },
            status: "present",
            $expr: {
                $ne: [
                    { $dayOfWeek: { $dateFromString: { dateString: "$workDate" } } },
                    1,
                ],
            },
        });
        let monthlySalary = await MonthlySalary.findOneAndUpdate(
            {
                employeeId,
                month,
            },
            {
                $setOnInsert: {
                    employeeId,
                    month,
                    dailySalary,
                    daysWorked: 0,
                    totalWorkingDays: workingDays,
                    monthlySalary: monthlySalaryAmount,
                    graceDaysAllowed: settings.graceDaysAllowed,
                    graceDaysUsed: 0,
                    graceDates: [],
                    totalLateDays: 0,
                    totalDeductionAmount: 0,
                    remainingSalary: monthlySalaryAmount,
                    deductions: [],
                },
            },
            {
                upsert: true,
                new: true,
                setDefaultsOnInsert: true,
            },
        );

        if (!monthlySalary) {
            throw new Error("Unable to create monthly salary");
        }
        monthlySalary.daysWorked = Math.min(
            attendanceCount,
            monthlySalary.totalWorkingDays
        ); // daysWorkedCalculation
        monthlySalary.payableSalary = Math.round(monthlySalary.dailySalary * monthlySalary.daysWorked * 100) / 100;
        monthlySalary.remainingSalary = Math.max(0, monthlySalary.payableSalary -monthlySalary.totalDeductionAmount);
        await monthlySalary.save();
        // Prevent duplicate salary processing for the same day
        const alreadyProcessed =
            monthlySalary.graceDates.includes(workDate) ||
            monthlySalary.deductions.some(
                (item: any) => item.workDate === workDate,
            );

        if (!alreadyProcessed) {
            const { time, minutes } = getOfficeTime(capturedAt);

            const graceMinutes = timeToMinutes("10:20");

            const isGraceTime =
                minutes >= 600 && minutes <= graceMinutes;

            // First three qualifying days are free
            if (
                isGraceTime &&
                monthlySalary.graceDaysUsed <
                monthlySalary.graceDaysAllowed
            ) {
                monthlySalary.graceDaysUsed += 1;
                monthlySalary.graceDates.push(workDate);

                await monthlySalary.save();
            } else {
                // Arriving before 10 AM has no deduction
                if (minutes < 600) {
                    // No salary change
                } else {
                    // Get applicable deduction percentage
                    const rule = settings.deductionPercentages.find(
                        (item: any) => {
                            return (
                                minutes >= timeToMinutes(item.fromTime) &&
                                minutes <= timeToMinutes(item.toTime)
                            );
                        },
                    );

                    // If grace days are exhausted, 10:00–10:20
                    // receives the first 2% penalty.
                    const percentage =
                        rule?.percentage ??
                        (isGraceTime ? 2 : 0); // need it 

                    if (percentage > 0) {
                        // Always calculate against original monthly salary
                        const calculatedAmount = Math.round(
                            (monthlySalary.dailySalary * percentage) / 100,
                        );

                        // Never deduct more than remaining salary
                        const remainingAmount = Math.max(
                            0,
                            monthlySalary.payableSalary -
                            monthlySalary.totalDeductionAmount,
                        );

                        const deductionAmount = Math.min(
                            calculatedAmount,
                            remainingAmount,
                        );

                        monthlySalary.totalLateDays += 1;

                        monthlySalary.totalDeductionAmount +=
                            deductionAmount;

                        monthlySalary.remainingSalary = Math.max(
                            0,
                            monthlySalary.payableSalary -
                            monthlySalary.totalDeductionAmount,
                        );

                        monthlySalary.deductions.push({
                            workDate,
                            checkIn: capturedAt,
                            percentage,
                            amount: deductionAmount,
                        });

                        await monthlySalary.save();
                    }
                }
            }
        }

        const countdownEndsAt = new Date(
            attendance.checkIn!.getTime() + 8 * 60 * 60 * 1000,
        );

        return res.status(201).json({
            success: true,
            message: "Attendance recorded successfully",
            data: {
                attendanceId: attendance._id,
                workDate: attendance.workDate,
                checkIn: attendance.checkIn,
                attendanceImage: attendance.attendanceImage,
                countdownEndsAt,
                salary: {
                    monthlySalary: monthlySalary.monthlySalary,
                    totalDeductionAmount: monthlySalary.totalDeductionAmount,
                    remainingSalary: monthlySalary.remainingSalary,
                    graceDaysAllowed:monthlySalary.graceDaysAllowed,
                    daysWorked : monthlySalary.daysWorked,
                    totalWorkingDays : monthlySalary.totalWorkingDays,
                    payableSalary : monthlySalary.payableSalary,
                    graceDaysUsed: monthlySalary.graceDaysUsed,
                    graceDaysRemaining: Math.max(
                        0,
                        monthlySalary.graceDaysAllowed -
                        monthlySalary.graceDaysUsed,
                    ),
                },
            },
        });

    } catch (error) {
        // Only delete uploaded image if attendance was NOT saved
        if (uploadedFileId && !attendanceSaved) {
            try {
                await imagekit.deleteFile(uploadedFileId);
            } catch (cleanupError) {
                console.error("ImageKit cleanup failed:", cleanupError);
            }
        }

        console.error("Attendance capture error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to record attendance",
        });
    }
};

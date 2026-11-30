import type { Request, Response } from "express";
import { Attendance } from "../model/attendance.model";
import { fileTypeFromBuffer } from "file-type";
import imagekit from "../utils/imagekit";
import connectDB from "../utils/db";
import { getWorkDate } from "../helpers/getWorkDate";

export const attendanceController = async (
    req: Request,
    res: Response,
) => {
    await connectDB();
    let uploadedFileId: string | undefined;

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

        // Retain image for 60 days
        const expiresAt = new Date(
            capturedAt.getTime() + 60 * 24 * 60 * 60 * 1000,
        );

        // Save attendance and ImageKit metadata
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
        const countdownEndsAt = new Date(
            attendance.checkIn!.getTime() + 8 * 60 * 60 * 1000
        );
        return res.status(201).json({
            success: true,
            message: "Attendance recorded successfully",
            data: {
                attendanceId: attendance._id,
                workDate: attendance.workDate,
                checkIn: attendance.checkIn,
                attendanceImage: attendance.attendanceImage,
                countdownEndsAt
            },
        });
    } catch (error) {
        if (uploadedFileId) {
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
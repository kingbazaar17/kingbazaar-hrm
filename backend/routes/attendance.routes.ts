import { Router } from "express";
import { attendanceController } from "../controllers/attendance.controller";
import { upload } from "../utils/multer";
import { getTodayAttendance } from "../controllers/get.today.attendance";
const router = Router();
export const attendanceRoute = router.post("/capture", upload.single("photo"), attendanceController);
export const getTodayAttendanceRoute = router.get("/today/:employeeId", getTodayAttendance);

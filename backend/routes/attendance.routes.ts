import { Router } from "express";
import { attendanceController } from "../controllers/attendance.controller";
import { upload } from "../utils/multer";
import { getTodayAttendance } from "../controllers/get.today.attendance";
import { employeeAttendanceLogoutController } from "../controllers/employee.logout.controller";
const router = Router();
export const attendanceRoute = router.post("/capture", upload.single("photo"), attendanceController);
export const getTodayAttendanceRoute = router.get("/today/:employeeId", getTodayAttendance);
export const employeeLogoutRoute = router.post("/employee/logout", employeeAttendanceLogoutController);
import express, {type Express} from "express"
import { attendanceRoute, employeeLogoutRoute, getAllEmployeesRoute, getEmployeeAttendanceRoute, getEmployeeByIdRoute, getTodayAttendanceRoute } from "../routes/all.routes";
import cors from "cors";
import { configDotenv } from "dotenv";
configDotenv();
const app : Express = express();
app.use(cors({
    origin : ["https://localhost:3000", "https://192.168.29.146:3000"],
    methods : ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials : true,
}))
app.use(express.json());
app.get("/cors-test", (req, res) => {
  res.json({ message: "CORS is working!" });
});
app.use("/api/attendance", attendanceRoute);
app.use(getTodayAttendanceRoute);
app.use(employeeLogoutRoute);
app.use(getAllEmployeesRoute);
app.use(getEmployeeByIdRoute);
app.use(getEmployeeAttendanceRoute);
app.listen(9000, ()=>{
   console.log("Server is running on port 9000");
})
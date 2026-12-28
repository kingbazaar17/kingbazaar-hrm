import express, {type Express} from "express"
import { attendanceRoute, employeeLogoutRoute, getAllEmployeesRoute, getEmployeeAttendanceRoute, getEmployeeByIdRoute, getTodayAttendanceRoute } from "../routes/all.routes";
import cors from "cors";
import { configDotenv } from "dotenv";
import { startDbService } from "../services/db.service";
configDotenv();
const app : Express = express();
app.use(cors({
    origin : ["https://localhost:3000", "https://192.168.29.146:3000", "http://192.168.29.146:3000"],
    methods : ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials : true,
}))
app.use(express.json());
app.get("/cors-test", (req, res) => {
  res.json({ message: "CORS is working!" });
});
app.get("/api/network-check", (req, res) => {
  const result = {
    detectedIP: req.ip,
    socketIP: req.socket.remoteAddress,
    forwardedFor: req.headers["x-forwarded-for"],
    hostname: req.hostname,
  };

  console.log("NETWORK CHECK:", result);
  res.json(result);
});
app.use(attendanceRoute);
app.use(getTodayAttendanceRoute);
app.use(employeeLogoutRoute);
app.use(getAllEmployeesRoute);
app.use(getEmployeeByIdRoute);
app.use(getEmployeeAttendanceRoute);
startDbService();
app.listen(9000, "0.0.0.0", ()=>{
   console.log("Server is running on port 9000");
})
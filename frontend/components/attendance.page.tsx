import { useState } from "react";
import Camera from "./camera";
import AttendanceTimer from "./attendance.timer";
import { Route } from "#/routes/employee";
import { captureAttendanceFn } from "#/server/capture.attendanceFn";

export default function AttendancePage() {
  const attendance = Route.useLoaderData();
  if (!attendance) {
    return <div className="text-xs text-center mt-2 text-red-500">
      
      Turn on the backend
    </div>
  }
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [hasAttendance, setHasAttendance] = useState<boolean | null>(attendance.hasAttendance as boolean ?? null);
const handleCapture = async (photo: Blob) => {
  try {
    setUploading(true);
    setMessage("");
    const formData = new FormData();
    formData.append("photo", photo, "attendance.jpg");
     await captureAttendanceFn({
      data: formData,
    });

    setMessage("Attendance recorded successfully!");
    setHasAttendance(true);

  } catch (error) {
    setMessage(
      error instanceof Error
        ? error.message === "Failed to fetch" ? "Turn on the backend" : error.message : ""
    );
  } finally {
    setUploading(false);
  }
};

  return (
    <div className="space-y-4 md:flex justify-center px-3 items-end flex-col">
      {hasAttendance === null ? (
        <p>Checking attendance...</p>
      ) : hasAttendance ? (
        <AttendanceTimer />
      ) : (
        <>
          <div className="flex flex-col items-center">
            <Camera onCapture={handleCapture} />
            <p className="dark:text-neutral-400 md:text-xs text-[10px] mt-2">Click to capture today's attendance</p>
          </div>
        </>
      )}

      {uploading && <p className="dark:text-neutral-300 md:text-xs text-[10px]">Uploading attendance photo...</p>}
      {message && <p className="text-red-600 md:text-xs text-[10px]">{message}</p>}
    </div>
  );
}
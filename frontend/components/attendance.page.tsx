import { useEffect, useState } from "react";
import Camera from "./camera";
import { checkUserSession } from "#/server/user.session";
import { VITE_BACKEND_URL } from "../helpers/env.provider";
import AttendanceTimer from "./attendance.timer";

export default function AttendancePage() {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [hasAttendance, setHasAttendance] = useState<boolean | null>(null);

  // Check today's attendance when page loads
  useEffect(() => {
    const checkAttendance = async () => {
      try {
        const session = await checkUserSession();

        if (
          !session.authenticated ||
          session.accountType !== "employee" ||
          !session.user?.employeeId
        ) {
          throw new Error("Employee login required");
        }

        const response = await fetch(
          `${VITE_BACKEND_URL}/today/${session.user.employeeId}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to check attendance");
        }

        setHasAttendance(result.hasAttendance);
      } catch (error) {
        console.error(error);
        setMessage(
          error instanceof Error ? error.message : "Unable to check attendance"
        );
        setHasAttendance(false);
      }
    };

    checkAttendance();
  }, []);

  const handleCapture = async (photo: Blob) => {
    try {
      setUploading(true);
      setMessage("");

      const session = await checkUserSession();

      if (
        !session.authenticated ||
        session.accountType !== "employee" ||
        !session.user?.employeeId
      ) {
        throw new Error("Employee login required");
      }

      const extensionMap: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
      };

      const extension = extensionMap[photo.type];

      if (!extension) {
        throw new Error("Unsupported image format");
      }

      const formData = new FormData();
      formData.append("photo", photo, `attendance.${extension}`);
      formData.append("employeeId", session.user.employeeId);

      const response = await fetch(
        `${VITE_BACKEND_URL}/api/attendance/capture`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Attendance failed");
      }

      setMessage("Attendance recorded successfully!");
      setHasAttendance(true);

    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4 flex justify-end px-3 items-center">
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

      {uploading && <p>Uploading attendance photo...</p>}
      {message && <p>{message}</p>}
    </div>
  );
}
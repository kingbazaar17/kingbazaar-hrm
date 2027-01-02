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

<div className="relative flex flex-col items-center justify-center space-y-4 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-blue-50/50 to-rose-50/40 px-4 py-6 shadow-[0_8px_30px_rgba(59,130,246,0.06)] transition-all duration-300 dark:border-white/10 dark:from-[#111629] dark:via-[#10172b] dark:to-[#1a1225] dark:shadow-[0_0_30px_rgba(59,130,246,0.06)] md:items-end md:px-6">

  {/* Ambient glow */}
  <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-blue-400/10 blur-[70px] dark:bg-blue-500/15" />
  <div className="pointer-events-none absolute -bottom-16 -left-16 size-40 rounded-full bg-rose-400/10 blur-[70px] dark:bg-rose-500/10" />

  <div className="relative z-10 flex w-full flex-col items-center gap-4 md:items-end">

    {hasAttendance === null ? (
      <p className="animate-pulse text-sm text-blue-600 dark:text-blue-400">
        Checking attendance...
      </p>
    ) : hasAttendance ? (
      <AttendanceTimer />
    ) : (
      <div className="flex flex-col items-center">
        <div className="rounded-2xl border border-blue-100 bg-white/70 p-3 shadow-[0_4px_20px_rgba(59,130,246,0.08)] dark:border-white/10 dark:bg-white/[0.03]">
          <Camera onCapture={handleCapture} />
        </div>

        <p className="mt-3 text-center text-[10px] text-slate-500 dark:text-slate-400 md:text-xs">
          Click to capture today's attendance
        </p>
      </div>
    )}

    {uploading && (
      <p className="animate-pulse text-[10px] font-medium text-blue-600 dark:text-blue-400 md:text-xs">
        Uploading attendance photo...
      </p>
    )}

    {message && (
      <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-center text-[10px] font-medium text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 md:text-xs">
        {message}
      </p>
    )}

  </div>
</div>

  );
}
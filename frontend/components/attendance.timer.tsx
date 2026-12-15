
import { useEffect, useState } from "react";
import { checkUserSession } from "#/server/user.session";
import { VITE_BACKEND_URL } from "../helpers/env.provider";

interface AttendanceData {
  checkIn: string;
  checkOut: string | null;
  countdownEndsAt: string | null;
  workingDuration: {
    hours: number;
    minutes: number;
    seconds: number;
    totalSeconds: number;
  };
  logoutType: "normal" | "early" | "emergency" | null;
  emergencyReason?: string | null;
}

export default function AttendanceTimer() {
  const [attendance, setAttendance] = useState<AttendanceData | null>(null);
  const [remaining, setRemaining] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch today's attendance
  useEffect(() => {
    const loadAttendance = async () => {
      try {
        const session = await checkUserSession();

        if (!session.authenticated || session.accountType !== "employee") {
          throw new Error("Employee login required");
        }

        const response = await fetch(
          `${VITE_BACKEND_URL}/api/attendance/today/${session.user.employeeId}`
        );

        const result = await response.json();
        console.log(result);
        if (!response.ok) {
          throw new Error(result.message || "Unable to load attendance");
        }

        if (result.hasAttendance && result.data) {
          setAttendance(result.data);

          if (!result.data.checkOut && result.data.countdownEndsAt) {
            setRemaining(
              Math.max(
                0,
                new Date(result.data.countdownEndsAt).getTime() - Date.now()
              )
            );
          }
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    loadAttendance();
  }, []);

  // Update countdown every second while attendance is active
  useEffect(() => {
    if (!attendance || attendance.checkOut || !attendance.countdownEndsAt) {
      return;
    }

    const updateTimer = () => {
      const timeLeft =
        new Date(attendance.countdownEndsAt!).getTime() - Date.now();

      setRemaining(Math.max(0, timeLeft));
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [attendance]);

  if (loading) {
    return (
      <div className="rounded-xl border p-5 dark:border-neutral-700 animate-pulse">
        <div className="h-3 w-32 rounded bg-neutral-200 dark:bg-neutral-700" />
        <div className="mt-4 h-9 w-48 rounded bg-neutral-200 dark:bg-neutral-700" />
        <div className="mt-3 h-3 w-24 rounded bg-neutral-200 dark:bg-neutral-700" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/30 p-5">
        <p className="text-sm font-medium text-red-500">
          Unable to load attendance
        </p>
        <p className="mt-1 text-xs text-gray-500">{error}</p>
      </div>
    );
  }

  if (!attendance) {
    return (
      <div className="rounded-xl border p-5 dark:border-neutral-700">
        <p className="text-sm font-medium">Today's attendance</p>
        <p className="mt-2 text-sm text-gray-500">
          No attendance recorded today.
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Upload your attendance photo to start your timer.
        </p>
      </div>
    );
  }

  const formatTime = (value: number) => String(value).padStart(2, "0");

  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  const worked = attendance.workingDuration;

  const checkInTime = new Date(attendance.checkIn).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    }
  );

  const checkOutTime = attendance.checkOut
    ? new Date(attendance.checkOut).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    })
    : null;

  return (
    <div className="max-w-xl">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl shadow-black/5 dark:border-neutral-700 dark:bg-neutral-950 dark:shadow-white/5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold dark:text-white">
              Today's attendance
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              {attendance.checkOut
                ? "Your work session is complete"
                : "Your work session is active"}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${attendance.checkOut
              ? "bg-green-500/10 text-green-600 dark:text-green-400"
              : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
              }`}
          >
            {attendance.checkOut ? "Completed" : "Active"}
          </span>
        </div>

        {/* Timer / Worked Duration */}
        <div className="mt-7">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            {attendance.checkOut ? "Total time worked" : "Remaining time"}
          </p>

          <h2 className="mt-2 text-4xl font-bold tracking-tight tabular-nums text-neutral-900 dark:text-green-500">
            {attendance.checkOut
              ? `${formatTime(worked.hours)}:${formatTime(worked.minutes)}:${formatTime(worked.seconds)}`
              : `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`}
          </h2>

          {!attendance.checkOut && remaining === 0 && (
            <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">
              Your 8-hour timer has ended.
            </p>
          )}
        </div>

        {/* Session Details */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-neutral-100 p-3 dark:bg-neutral-900">
            <p className="text-sm text-neutral-500">Check in</p>
            <p className="mt-1 text-sm font-semibold dark:text-white">
              {checkInTime}
            </p>
          </div>

          <div className="rounded-xl bg-neutral-100 p-3 dark:bg-neutral-900">
            <p className="text-sm text-neutral-500">Check out</p>
            <p className="mt-1 text-sm font-semibold dark:text-white">
              {checkOutTime ?? "Not checked out"}
            </p>
          </div>
        </div>

        {/* Completed Attendance Details */}
        {attendance.checkOut && (
          <div className="mt-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <p className="text-xs text-neutral-500">Logout type</p>

              <span className="text-xs font-semibold capitalize dark:text-white">
                {attendance.logoutType ?? "Not specified"}
              </span>
            </div>

            {attendance.logoutType === "emergency" &&
              attendance.emergencyReason && (
                <div className="mt-3 rounded-lg bg-amber-500/10 p-3">
                  <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                    Emergency reason
                  </p>
                  <p className="mt-1 text-sm dark:text-neutral-200">
                    {attendance.emergencyReason}
                  </p>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}

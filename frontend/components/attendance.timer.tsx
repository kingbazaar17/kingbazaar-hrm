
import { useEffect, useState } from "react";
import { checkUserSession } from "#/server/user.session";
import {BACKEND_URL } from "../helpers/env.provider";

interface AttendanceData {
  checkIn: string;
  countdownEndsAt: string;
}

export default function AttendanceTimer() {
  const [attendance, setAttendance] = useState<AttendanceData | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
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
          `${BACKEND_URL}/api/attendance/today/${session.user.employeeId}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load attendance");
        }

        if (result.hasAttendance) {
          setAttendance(result.data);
          setRemaining(
            Math.max(
              0,
              new Date(result.data.countdownEndsAt).getTime() - Date.now()
            )
          );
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

  // Update countdown every second
  useEffect(() => {
    if (!attendance) return;

    const interval = setInterval(() => {
      const timeLeft =
        new Date(attendance.countdownEndsAt).getTime() - Date.now();

      setRemaining(Math.max(0, timeLeft));
    }, 1000);

    return () => clearInterval(interval);
  }, [attendance]);

  if (loading) return <p>Loading attendance...</p>;

  if (error) return <p className="text-red-500">{error}</p>;

  if (!attendance) {
    return (
      <div className="rounded-xl border p-4">
        <p>No attendance recorded today.</p>
        <p className="text-sm text-gray-500">
          Upload your attendance photo to start your timer.
        </p>
      </div>
    );
  }

  const hours = Math.floor((remaining ?? 0) / 3600000);
  const minutes = Math.floor(((remaining ?? 0) % 3600000) / 60000);
  const seconds = Math.floor(((remaining ?? 0) % 60000) / 1000);

  return (
    <div className="rounded-xl border p-5 dark:border-neutral-600 shadow-2xl shadow-white/30">
      <p className="text-sm dark:text-gray-400">Today's attendance</p>
      <p className="text-xs dark:text-gray-300">Your remaining time</p>
      <h2 className="mt-2 text-3xl font-bold tabular-nums">
        {String(hours).padStart(2, "0")}:
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </h2>

      {remaining === 0 && (
        <p className="mt-2 text-sm text-red-500">
          Your 8-hour timer has ended.
        </p>
      )}
    </div>
  );
}

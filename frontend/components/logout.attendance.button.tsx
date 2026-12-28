
import { useState } from "react";
import { Loader2 } from "lucide-react";

import { employeeAttendanceLogout } from "#/server/employee.attendance.logout";
import type { AttendanceLogoutType } from "../types/Attendance.Logout.Type";

export function LogoutAttendanceButton() {
  const [loading, setLoading] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  const handleLogout = async () => {
    if (loading || checkedOut) return;

    setLoading(true);

    try {
      const response: AttendanceLogoutType =
        await employeeAttendanceLogout();

      if (!response.success) {
        throw new Error("Attendance logout failed");
      }

      if (response.data.checkOut) {
        setCheckedOut(true);
      }
    } catch (error) {
      console.error("Attendance logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return checkedOut ? (
    <div className="p-2 text-xs uppercase text-green-600">
      Already Logged Out
    </div>
  ) : (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      aria-label="Logout from attendance"
      title="Logout from attendance"
      className="p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-40 uppercase dark:hover:text-red-600 text-red-400"
    >
      {loading ? (
        <Loader2 size={17} className="animate-spin" />
      ) : (
        <span className="text-xs">Log Out</span>
      )}
    </button>
  );
}

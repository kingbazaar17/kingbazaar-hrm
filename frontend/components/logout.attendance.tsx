
import { useState } from "react";
import { employeeAttendanceLogout } from "#/server/employee.attendance.logout";
import { Loader2 } from "lucide-react";
export function LogoutAttendanceButton() {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await employeeAttendanceLogout();
      if (!response.success) {
        throw new Error("Attendance logout failed");
      }
      window.dispatchEvent(new Event("attendance-updated"));
    } catch (error) {
      console.error("Attendance logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      aria-label="Logout from attendance"
      title="Logout from attendance"
      className="p-2 transition  hover:bg-red-700 bg-red-500 disabled:cursor-not-allowed disabled:opacity-40 uppercase dark:hover:text-white"
    >
      {loading ? (
        <Loader2 size={17} className="animate-spin" />
      ) : (
        <div className="text-xs">Log Out</div>
      )}
    </button>
  );
}


import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogoutCookie_clear } from "#/server/admin.logout";
import { employeeAttendanceLogout } from "#/server/employee.attendance.logout";
import { LogOut } from "lucide-react";
type LogoutButtonProps = {
  user: {
    role: "admin" | "semi_admin" | "employee";
  };
};

export function LogoutButton({ user }: LogoutButtonProps) {
  const navigate = useNavigate();
  const [emergency, setEmergency] = useState(false);
  const [emergencyReason, setEmergencyReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (loading) return;

    setLoading(true);

    try {
      if (user.role === "employee") {
        const response = await employeeAttendanceLogout({
          data: {
            logoutType: emergency ? "emergency" : undefined,
            emergencyReason: emergency
              ? emergencyReason.trim()
              : undefined,
          },
        });

        if (!response.success) {
          throw new Error("Attendance logout failed");
        }
      }

      await LogoutCookie_clear();
      await navigate({ to: "/", replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex ${user.role === "employee" ? "justify-between" : "justify-end"}`}>
      {user.role === "employee" && (
        <>
          <label className="flex  items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={emergency}
              onChange={(e) => setEmergency(e.target.checked)}
              disabled={loading}
              className="cursor-pointer"
            />
            Emergency logout
          </label>

          {emergency && (
            <textarea
              value={emergencyReason}
              onChange={(e) => setEmergencyReason(e.target.value)}
              placeholder="Please explain why you need to leave early..."
              rows={3}
              disabled={loading}
              required
              className="w-full rounded-xl border border-gray-300 bg-transparent p-3 text-sm outline-none focus:border-black resize-none"
            />
          )}
        </>
      )}

      <button
        type="button"
        onClick={handleLogout}
        disabled={loading || (emergency && !emergencyReason.trim())}
        className="rounded-lg p-2 text-neutral-400 transition  hover:bg-neutral-200 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
        >
      <LogOut size={17} />
      </button>
    </div>
  );
}


import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogoutCookie_clear } from "#/server/admin.logout";
import { employeeAttendanceLogout } from "#/server/employee.attendance.logout";
type LogoutButtonProps = {
  user: {
    role: "admin" | "semi_admin" | "employee";
  };
};
export function LogoutButton({user} : LogoutButtonProps) {
  const navigate = useNavigate();
  const [emergency, setEmergency] = useState(false);
  const [emergencyReason, setEmergencyReason] = useState<string>("");
  const [loading, setLoading] = useState(false);
const handleLogout = async () => {
    if (loading) return;
    setLoading(true);

    try {
        if (user.role === "employee") {
            try {
                await employeeAttendanceLogout({
                    data: {
                        logoutType: emergency ? "emergency" : undefined,
                        emergencyReason: emergency
                            ? emergencyReason.trim()
                            : undefined,
                    },
                });
            } catch (error) {
                if (
                    !(error instanceof Error) ||
                    error.message !== "Already logged out"
                ) {
                    throw error;
                }
            }

            await LogoutCookie_clear();
            await navigate({ to: "/", replace: true });
            return;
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
    <div className="flex flex-col gap-6 items-center">

      {user.role === "employee" && (
        <>
          <label className="flex items-center gap-2 text-sm">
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
        disabled={
          loading ||
          (emergency && !emergencyReason.trim())
        }
        className="interactive-button"
      >
        {loading ? "Please wait..." : "Log out"}
      </button>

    </div>
  );
}

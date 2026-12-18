
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { Logout } from "#/server/logout.serverFn";
type LogoutButtonProps = {
  user: {
    role: "admin" | "semi_admin" | "employee";
  };
};

export function LogoutButton({ user }: LogoutButtonProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const handleLogout = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await Logout();
      if (!response.success) {
        throw new Error("Attendance logout failed");
      }
      await navigate({ to: "/", replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-200 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-neutral-800 dark:hover:text-white"
      >
        <LogOut size={17} />
      </button>
    </div>
  );
}

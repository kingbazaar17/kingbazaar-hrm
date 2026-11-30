
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { adminLogout } from "#/server/admin.logout";

export function LogoutButton() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (loading) return;

    setLoading(true);

    try {
      await adminLogout();
      await navigate({ to: "/", replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="interactive-button"
    >
      {loading ? "Logging out..." : "Log out"}
    </button>
  );
}

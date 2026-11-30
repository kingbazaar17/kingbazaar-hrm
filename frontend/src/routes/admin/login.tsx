
import { adminLogin } from "#/server/admin.login";
import { checkUserSession } from "#/server/user.session";
import {
  createFileRoute,
  useNavigate,
  redirect,
} from "@tanstack/react-router";
import { useState } from "react";
import type { AdminLoginInput } from "../../../types/UserType";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    const session = await checkUserSession();

    if (session.authenticated) {
      throw redirect({ to: "/admin" });
    }
  },
  component: RouteComponent,
});
async function handleAdminLogin({ username, password }: AdminLoginInput) {
  console.log([username, password]);
  return await adminLogin({
    data: {
      username: username.trim(),
      password
    }
  })
}
function RouteComponent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const onSubmitAdminLogin = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const username = String(formData.get("username") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      await handleAdminLogin({ username, password });

      await navigate({ to: "/admin" });
    } catch {
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };
  return (
<main className="auto-theme flex min-h-screen items-center justify-center px-4 py-10">
  <div className="w-full max-w-md rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-800 p-7 shadow-[0_8px_35px_rgba(37,75,130,0.06)] sm:p-9">

    {/* Brand */}
    <div className="mb-8 text-center">
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight">
        Welcome back
      </h1>

      <p className="mt-2 text-sm opacity-60">
        Sign in to your HRM admin account
      </p>
    </div>

    {/* Login form UI */}
    <form className="space-y-5" onSubmit={onSubmitAdminLogin}>
      <div>
        <label
          htmlFor="username"
          className="mb-2 block text-sm font-medium"
        >
          Username
        </label>

        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="Enter your username"
          required
          className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-neutral-900 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 dark:placeholder:text-neutral-500 hover:border-black/20 dark:hover:border-white/20 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium"
        >
          Password
        </label>

        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          required
          className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-neutral-900 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 dark:placeholder:text-neutral-500 hover:border-black/20 dark:hover:border-white/20 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl cursor-pointer bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Signing in..." : "Sign in to dashboard"}
      </button>

      {error && (
        <div className="mt-2 text-center text-sm font-semibold text-red-500">
          {error}
        </div>
      )}
    </form>

    <div className="mt-7 border-t border-black/10 dark:border-white/10 pt-5">
      <p className="text-center text-xs leading-5 opacity-50">
        Secure access · Authorized personnel only
      </p>
    </div>

  </div>
</main>
  );
}

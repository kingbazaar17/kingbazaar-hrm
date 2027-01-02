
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
      throw redirect({ to: "/admin" })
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

    <main className="auto-theme relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 text-slate-900 transition-colors duration-300 dark:bg-[#080b18] dark:text-white">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px] dark:bg-blue-600/20" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-rose-400/10 blur-[120px] dark:bg-rose-500/20" />

      <div className="relative w-full max-w-md rounded-2xl border border-slate-200/80 bg-white/90 p-7 shadow-[0_8px_40px_rgba(59,130,246,0.08)] backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-[#111629]/90 dark:shadow-[0_0_50px_rgba(59,130,246,0.08),0_0_70px_rgba(244,63,94,0.04)] sm:p-9">

        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/10 bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-rose-500/10 text-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.08)] dark:border-blue-400/20 dark:from-blue-500/20 dark:via-indigo-500/15 dark:to-rose-500/20 dark:text-blue-400 dark:shadow-[0_0_25px_rgba(96,165,250,0.12)]">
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

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in to your HRM admin account
          </p>
        </div>

        {/* Login form */}
        <form className="space-y-5" onSubmit={onSubmitAdminLogin}>

          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:shadow-[0_0_18px_rgba(59,130,246,0.10)] dark:border-white/10 dark:bg-[#0b1020] dark:text-white dark:placeholder:text-slate-600 dark:hover:border-blue-400/30 dark:focus:border-blue-400/70 dark:focus:shadow-[0_0_18px_rgba(59,130,246,0.12)]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-rose-300 focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10 focus:shadow-[0_0_18px_rgba(244,63,94,0.08)] dark:border-white/10 dark:bg-[#0b1020] dark:text-white dark:placeholder:text-slate-600 dark:hover:border-rose-400/30 dark:focus:border-rose-400/70 dark:focus:shadow-[0_0_18px_rgba(244,63,94,0.12)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full cursor-pointer overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-rose-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(99,102,241,0.20)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_4px_28px_rgba(236,72,153,0.25)] focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>

          {error && (
            <div className="mt-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-center text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400">
              {error}
            </div>
          )}
        </form>

        <div className="mt-7 border-t border-slate-200 pt-5 dark:border-white/10">
          <p className="text-center text-xs leading-5 text-slate-400 dark:text-slate-500">
            <span className="text-blue-600 dark:text-blue-400">Secure access</span>
            {" · "}
            Authorized personnel only
          </p>
        </div>

      </div>
    </main>

  );
}

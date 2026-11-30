import { checkUserSession } from '#/server/user.session';
import { createFileRoute, Link, redirect, useNavigate } from '@tanstack/react-router'
import { useState } from 'react';
import type { EmployeeLoginInput } from '../../../types/UserType';
import { employeeLogin } from '#/server/employee.login';
import { LuEye, LuEyeClosed } from 'react-icons/lu';

export const Route = createFileRoute('/employee/login')({
  beforeLoad: async () => {
    const session = await checkUserSession();

    if (session.authenticated) {
      throw redirect({ to: "/employee" });
    }
  },
  component: RouteComponent,
})
async function handleEmployeeLogin({ employeeId, password }: EmployeeLoginInput) {
  return await employeeLogin({
    data: {
      employeeId: employeeId.trim(),
      password
    }
  })
}
function RouteComponent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showpassword, setShowpassword] = useState(false);
  const onSubmitAdminLogin = async (
    event: React.SubmitEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const employeeId = String(formData.get("employeeId") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      await handleEmployeeLogin({ employeeId, password });
      await navigate({ to: "/admin" });
    } catch (error) {
      console.error(error);
      setError("Invalid employee ID or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auto-theme flex min-h-screen items-center justify-center px-4 py-10">

      <div className="w-full max-w-md rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-800 p-7 shadow-lg sm:p-9">

        {/* Brand */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-900 text-white dark:bg-neutral-200 dark:text-black">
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
            Login to your employee portal
          </p>
        </div>

        {/* Login form */}
        <form className="space-y-5" onSubmit={onSubmitAdminLogin}>

          <div>
            <label
              htmlFor="employeeId"
              className="mb-2 block text-sm font-medium"
            >
              Employee ID
            </label>

            <input
              id="employeeId"
              name="employeeId"
              type="text"
              autoComplete="username"
              placeholder="Enter your employee ID"
              required
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-neutral-900 px-4 py-3 text-sm text-black dark:text-white outline-none transition placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>
            <div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showpassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-neutral-900 px-4 py-3 pr-12 text-sm text-black dark:text-white outline-none transition placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowpassword(!showpassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
                  aria-label={showpassword ? "Hide password" : "Show password"}
                >
                  {showpassword ? (
                    <LuEye size={19} />
                  ) : (
                    <LuEyeClosed size={19} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="interactive-button w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>

          <div className="flex flex-col items-center gap-y-5">
            <p className="text-sm opacity-60">
              You can edit your details in dashboard
            </p>
          </div>

          {error && (
            <div className="mt-2 text-center text-sm font-semibold text-red-500">
              {error}
            </div>
          )}
        </form>

        <div className="mt-7 border-t border-black/10 dark:border-white/10 pt-5">
          <p className="text-center text-xs leading-5 opacity-50">
            Secure access · Employee Only
          </p>
        </div>
      </div>
    </main>
  );
}

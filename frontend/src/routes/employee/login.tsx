import { checkUserSession } from '#/server/user.session';
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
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

<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b18] px-4 py-10 text-white">

  {/* Ambient glow */}
  <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
  <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-rose-500/20 blur-[120px]" />
  <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />

  <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#111629]/90 p-7 shadow-[0_0_50px_rgba(59,130,246,0.08),0_0_80px_rgba(244,63,94,0.05)] backdrop-blur-xl sm:p-9">

    {/* Brand */}
    <div className="mb-8 text-center">
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500 to-rose-500 text-white shadow-[0_0_25px_rgba(96,165,250,0.3)]">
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

      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Welcome back
      </h1>

      <p className="mt-2 text-sm text-slate-400">
        Login to your employee portal
      </p>
    </div>

    {/* Login form */}
    <form className="space-y-5" onSubmit={onSubmitAdminLogin}>

      <div>
        <label
          htmlFor="employeeId"
          className="mb-2 block text-sm font-medium text-slate-200"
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
          className="w-full rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 hover:border-blue-400/30 focus:border-blue-400/70 focus:ring-4 focus:ring-blue-500/10 focus:shadow-[0_0_18px_rgba(59,130,246,0.12)]"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-slate-200"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="password"
            name="password"
            type={showpassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            className="w-full rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 pr-12 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 hover:border-rose-400/30 focus:border-rose-400/70 focus:ring-4 focus:ring-rose-500/10 focus:shadow-[0_0_18px_rgba(244,63,94,0.12)]"
          />

          <button
            type="button"
            onClick={() => setShowpassword(!showpassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-blue-300"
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

      <button
        type="submit"
        disabled={loading}
        className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-rose-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_25px_rgba(99,102,241,0.25)] transition-all duration-300 hover:shadow-[0_4px_30px_rgba(236,72,153,0.3)] hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="relative z-10">
          {loading ? "Signing in..." : "Sign in to dashboard"}
        </span>
      </button>

      <div className="flex flex-col items-center gap-y-5">
        <p className="text-sm text-slate-500">
          You can edit your details in dashboard
        </p>
      </div>

      {error && (
        <div className="mt-2 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-center text-sm font-medium text-rose-400">
          {error}
        </div>
      )}
    </form>

    <div className="mt-7 border-t border-white/10 pt-5">
      <p className="text-center text-xs leading-5 text-slate-500">
        <span className="text-blue-400">Secure access</span>
        {" · "}
        Employee Only
      </p>
    </div>
  </div>
</main>

  );
}

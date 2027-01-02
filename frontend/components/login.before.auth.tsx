import { Link } from "@tanstack/react-router"

const LoginBeforeAuth = () => {
  const roles = [
    {
      title: "Admin",
      description: "Manage HR operations and system settings",
      to: "/admin",
    },
    {
      title: "Semi Admin",
      description: "Manage assigned HR tasks and employees",
      to: "/semi-admin",
    },
    {
      title: "Employee",
      description: "Access your employee account and records",
      to: "/employee",
    },
  ] as const

  return (


    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 dark:bg-neutral-950 sm:px-6 sm:py-20">
      {/* Theme-reactive background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-500/15 blur-[110px] dark:bg-blue-600/20" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-red-500/10 blur-[110px] dark:bg-red-600/20" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/5 blur-[120px] dark:bg-pink-500/10" />

      <div className="relative mx-auto w-full max-w-md">

        <header className="mb-10 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 via-blue-500 to-red-500 text-2xl font-black text-white shadow-xl shadow-blue-500/25 transition-transform duration-300 hover:scale-105">
            H
          </div>

          <h1 className="bg-linear-to-r from-blue-600 via-blue-500 to-red-500 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Welcome to HR
          </h1>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Select your role to continue
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-linear-to-r from-blue-600 via-pink-400 to-red-500" />

        </header>

        <section className="space-y-4">

          {roles.map((role) => (
            <Link
              key={role.to}
              to={role.to}
              className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 dark:border-neutral-800 dark:bg-neutral-900/90 dark:hover:border-blue-800 dark:hover:shadow-blue-500/10"
            >

              {/* Subtle hover glow */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-blue-500/5 via-pink-500/5 to-red-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Gradient side accent */}
              <div className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-blue-500 via-blue-400 to-red-500 opacity-70 transition-all duration-300 group-hover:w-1.5 group-hover:opacity-100" />

              <div className="relative min-w-0 pl-2">

                <h2 className="font-bold text-slate-800 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {role.title}
                </h2>

                <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                  {role.description}
                </p>

              </div>

              <div className="relative ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-linear-to-br group-hover:from-blue-600 group-hover:to-red-500 group-hover:text-white dark:bg-blue-950/50 dark:text-blue-400 dark:group-hover:from-blue-500 dark:group-hover:to-red-500">
                <span className="text-lg">→</span>
              </div>

            </Link>
          ))}

        </section>

        <footer className="mt-10 text-center">
          <div className="mx-auto mb-3 h-px w-full bg-linear-to-r from-transparent via-blue-300/60 to-transparent dark:via-blue-800/50" />

          <p className="text-xs font-medium tracking-wide text-slate-400 dark:text-slate-500">
            HUMAN RESOURCE MANAGEMENT SYSTEM
          </p>
        </footer>

      </div>
    </main>


  )
}

export default LoginBeforeAuth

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
    <main className="min-h-screen  px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-8 text-center">
          <div className="mx-auto mb-4 not-dark:bg-neutral-900 dark:bg-white dark:text-black not-dark:text-white flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold">
            H
          </div>

          <h1 className="text-2xl font-bold tracking-tight  sm:text-3xl">
            Welcome to HR
          </h1>

          <p className="mt-2 text-sm ">
            Select your role to continue
          </p>
        </header>

        <section className="space-y-3">
          {roles.map((role) => (
            <Link
              key={role.to}
              to={role.to}
              className="group flex items-center 
              justify-between rounded-xl border 
              dark:bg-gray-300 dark:text-black not-dark:bg-neutral-700 not-dark:text-white
              not-dark:hover:bg-neutral-800
              hover:dark:bg-gray-200 transition-colors duration-200
              max-sm:p-3
              sm:p-5"
            >
              <div className="min-w-0">
                <h2 className="font-semibold">
                  {role.title}
                </h2>

                <p className="mt-1 text-sm leading-5">
                  {role.description}
                </p>
              </div>
            </Link>
          ))}
        </section>

        <footer className="mt-8 text-center text-sm">
          Human Resource Management System
        </footer>
      </div>
    </main>
  )
}

export default LoginBeforeAuth

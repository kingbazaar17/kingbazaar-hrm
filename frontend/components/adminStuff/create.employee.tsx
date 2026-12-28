import { createEmployee } from "#/server/employee.signup"
import React, { useState } from "react";
import { employeeCategory } from "../../types/CategoryEnum";
import { formatIndianNumber } from "../../helpers/formatIndianNumber";
const CreateEmployee = () => {
  const [msg, setMsg] = useState<string>("");
  const [err, setErr] = useState<string>("");
  const [salary, setSalary] = useState("");
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password") as string;
    const employeeId = formData.get("employeeId") as string;
    const employeeSalary = Number(salary.replace(/,/g, ""))
    const employeeName = formData.get("employeeName") as string;
     const category = formData.get("category") as employeeCategory;
    try {
      const response = await createEmployee({
        data: {
          employeeId,
          password,
          employeeSalary,
          employeeName,
          category,     
        }
      })
      if (response.message) {
        setMsg(response.message)
      }
    } catch (error) {
      console.error("Employee signup failed : ", error);
      setErr(error instanceof Error ? error.message : "Something went wrong");
    }
  }
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Create Employee
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Add a new employee to the Kingbazar workforce.
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 sm:p-7">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="employeeId" className="text-sm font-semibold">
                Employee ID
              </label>
              <input
                id="employeeId"
                name="employeeId"
                type="text"
                required
                placeholder="KB_1234567890"
                className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-white"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="employeeName" className="text-sm font-semibold">
                Employee Name
              </label>
              <input
                id="employeeName"
                name="employeeName"
                type="text"
                required
                placeholder="Enter full name"
                className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-white"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold">
                Employee Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Create a password"
                className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-white"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="employeeSalary" className="text-sm font-semibold">
                Monthly Salary
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-500">
                  ₹
                </span>
                <input
                  id="employeeSalary"
                  name="employeeSalary"
                  type="text"
                  inputMode="decimal"
                  min="0"
                  step={0.01}
                  value={salary}
                  onChange={(e)=>setSalary(formatIndianNumber(e.target.value))}
                  required
                  placeholder="15000"
                  className="w-full rounded-lg border border-neutral-300 bg-neutral-50 py-2.5 pl-8 pr-3 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-white"
                />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-semibold">
              Employee Designation
            </label>

            <select
              name="category"
              id="category"
              required
              defaultValue=""
              className="w-full cursor-pointer rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm outline-none transition focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
            >
              <option value="" disabled>
                Select employee designation
              </option>
              {Object.values(employeeCategory).map((category) => (
                <option key={category} value={category}>
                  {category
                    .split("_")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </option>
              ))}
            </select>
          </div>
          <div className="border-t border-neutral-200 pt-5 dark:border-neutral-700">
            <p className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
              Please verify the employee details before creating the account.
            </p>

            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700 active:scale-[0.98] dark:bg-white dark:text-black dark:hover:bg-neutral-200 sm:w-auto"
              >
                Create Employee
              </button>
            </div>
          </div>
        </form>
      {
        msg && <div className="text-green-500 text-sm font-semibold">{msg}</div>
      }
      {
        err && <div className="text-red-500 text-sm font-semibold">{err}</div>
      }
      </div>
    </div>
  )
}

export default CreateEmployee
import UserDate from "./UserDate";
import { Route } from "#/routes/employee/apply-leave/route";
import { useState } from "react";
import type { DatePayload } from "../types/DatePayloadType";
const LeaveForm = () => {
  const {leaveType} = Route.useLoaderData();
  const [date, setDate] = useState<DatePayload>();
  return (

    <div className="mx-auto mt-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-950">

      <div className="h-1.5 bg-linear-to-r from-blue-600 via-pink-500 to-red-500" />

      <div className="space-y-6 p-6 sm:p-8">

        <div className="text-center">
          <h1 className="bg-linear-to-r from-blue-600 via-pink-500 to-red-500 bg-clip-text text-2xl font-extrabold text-transparent">
            Apply for Leave
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Fill in the details to submit your leave request.
          </p>
        </div>

        <form action="" className="flex flex-col gap-3">

          <label
            htmlFor="leaveType"
            className="text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Leave Type
          </label>

          <select
            name="leaveType"
            id="leaveType"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition-all focus:border-pink-400 focus:ring-4 focus:ring-pink-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {
              leaveType.map((item)=>(
               <option value={item} key={item}>{item}</option>
              ))
            }
          </select>

          <label className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Choose Date
          </label>

  
            <UserDate
              handleCallback={(data) => setDate(data)}
            />
          <button
            type="submit"
            className="mt-4 h-12 rounded-xl bg-linear-to-r from-blue-600 via-pink-500 to-red-500 text-sm font-bold text-white shadow-lg shadow-pink-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/30 active:translate-y-0"
          >
            Apply for Leave &rarr;
          </button>

        </form>
        {
          date && <div>{JSON.stringify(date)}</div>
        }
      </div>
    </div>

  )
}

export default LeaveForm

import { useState } from "react";
import { Link} from "@tanstack/react-router";
import { Search, ChevronRight, Users } from "lucide-react";
import { Route as AdminRoute } from "#/routes/admin/emp-monthly/route";
import type { EmployeeSchemaType } from "../../types/UserType";
const GetAllEmployeeListForMonthlySalaryAndDeduction = () => {
  const {employees} = AdminRoute.useRouteContext();
  const [search, setSearch] = useState("");
  const filteredEmployees : EmployeeSchemaType[] = employees.filter((e : any) => {
    const query = search.toLowerCase();

    return (
      e.employeeName.toLowerCase().includes(query) ||
      e.employeeId.toLowerCase().includes(query) ||
      e.category.toLowerCase().includes(query)
    );
  });

  const formatSalary = (salary: string) => {
    const amount = Number(salary);

    if (!Number.isFinite(amount)) return salary;

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (

<section className="w-full flex flex-col gap-5">

  {/* Header */}
  <div className="flex items-center justify-between">
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        Employees
      </h2>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
        Manage employee salary records
      </p>
    </div>

    <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
      <Users size={17} />
      {employees.length} Employees
    </div>
  </div>

  {/* Search */}
  <div className="relative">
    <Search
      size={18}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500"
    />

    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search by name or employee ID..."
      className="w-full h-12 pl-11 pr-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 text-sm outline-none transition-colors focus:border-neutral-400 dark:focus:border-neutral-600 placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
    />
  </div>

  {/* Employee list */}
  <div className="flex flex-col gap-2">
    {filteredEmployees.length > 0 ? (
      filteredEmployees.map((e) => (
        <Link
          to="/admin/emp-monthly/$empId"
          params={{empId : e.employeeId as string}}
          key={e.employeeId}
          className="w-full text-left flex items-center gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group"
        >
          {/* Avatar */}
          <div className="size-11 shrink-0 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300 font-semibold">
            {e.employeeName.charAt(0).toUpperCase()}
          </div>

          {/* Employee details */}
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <span className="font-medium text-sm text-neutral-900 dark:text-neutral-100 truncate">
              {e.employeeName}
            </span>

            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              {e.employeeId}
            </span>

            <span className="text-xs text-neutral-500 dark:text-neutral-400 capitalize">
              {e.category.replaceAll("_", " ")}
            </span>
          </div>

          {/* Salary */}
          <div className="flex flex-col items-end gap-1 shrink-0">
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {formatSalary(String(e.employeeSalary))}
            </span>

            <span className="text-xs text-neutral-400 dark:text-neutral-500">
              Monthly salary
            </span>
          </div>

          <ChevronRight
            size={18}
            className="shrink-0 text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors"
          />
        </Link>
      ))
    ) : (
      <div className="flex flex-col items-center justify-center py-14 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl">
        <Search size={25} className="text-neutral-400 dark:text-neutral-500 mb-3" />

        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
          No employees found
        </p>

        <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
          Try searching with another name or ID.
        </p>
      </div>
    )}
  </div>
</section>

  );
};

export default GetAllEmployeeListForMonthlySalaryAndDeduction;

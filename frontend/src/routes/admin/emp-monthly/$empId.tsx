
import { createFileRoute } from "@tanstack/react-router";
import EmpMonthlySalary from "../../../../components/adminStuff/emp.monthly.salary";
import { getEmployeeMonthlySalaryFn } from "#/server/get.employee.monthly.salaryFn"; 

export const Route = createFileRoute("/admin/emp-monthly/$empId")({
  beforeLoad: async ({ params }) => {
    const monthlySalaries = await getEmployeeMonthlySalaryFn({
      data: {
        employeeId: params.empId,
      },
    });

    return {
      monthlySalaries,
    };
  },
  component: EmpMonthlySalary,
});

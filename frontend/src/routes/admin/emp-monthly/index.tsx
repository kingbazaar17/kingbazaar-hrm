import { createFileRoute } from '@tanstack/react-router'
import GetAllEmployeeListForMonthlySalaryAndDeduction from '../../../../components/adminStuff/emp.list.for.monthly.salary.deduction'
export const Route = createFileRoute('/admin/emp-monthly/')({
  component: GetAllEmployeeListForMonthlySalaryAndDeduction,
})


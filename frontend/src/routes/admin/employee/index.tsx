import { createFileRoute } from '@tanstack/react-router'
import GetAllEmployeeList from '../../../../components/adminStuff/get.all.employee.list'
export const Route = createFileRoute('/admin/employee/')({
  component: GetAllEmployeeList,
})
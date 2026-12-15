import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/emp-monthly/$empId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/emp-monthly/$empId"!</div>
}

import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/create-dept/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/create-dept/"!</div>
}

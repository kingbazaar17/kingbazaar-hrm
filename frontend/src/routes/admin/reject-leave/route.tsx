import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/reject-leave')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/reject-leave"!</div>
}

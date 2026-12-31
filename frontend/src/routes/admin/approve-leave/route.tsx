import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/approve-leave')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/approve-leave"!</div>
}

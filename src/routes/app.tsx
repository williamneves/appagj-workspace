import { createFileRoute } from "@tanstack/react-router"

import { Authenticated, AuthLoading, Unauthenticated } from "convex/react"

export const Route = createFileRoute("/app")({
  component: RouteComponent
})

function RouteComponent() {
  return (
    <div>
      <AuthLoading>
        <div>Loading...</div>
      </AuthLoading>
      <Unauthenticated>
        <>usuario no autenticado</>
      </Unauthenticated>
      <Authenticated>
        <>usuario autenticado</>
      </Authenticated>
    </div>
  )
}

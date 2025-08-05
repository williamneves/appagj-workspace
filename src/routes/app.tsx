import { convexQuery } from "@convex-dev/react-query"
import { createFileRoute, redirect, useRouter } from "@tanstack/react-router"
import { api } from "convex/_generated/api"
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react"
import { authClient } from "@/lib/auth-client"

export const Route = createFileRoute("/app")({
  beforeLoad: async (ctx) => {
   try {
     const user = await ctx.context.queryClient.ensureQueryData(
      convexQuery(api.auth.getCurrentUser, {})
    )
    if (!user) {
      return redirect({ to: "/" })
    }
    return { user }
   } catch (error) {
    console.error(error)
    return redirect({ to: "/" })
   }
  },
  errorComponent: (error) => <div>Error: {error.error.message}</div>,
  component: RouteComponent
})

function RouteComponent() {
  const router = useRouter()
  const handleSignOut = async () => {
    const data = await authClient.signOut()
    console.log(data)
    if (data.error) {
      console.error(data.error)
    }
    if (data.data) {
      router.navigate({ to: "/" })
    }
  }
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <AuthLoading>
        <div className="animate-pulse font-bold text-2xl">Loading...</div>
      </AuthLoading>
      <Unauthenticated>
        <div className="font-bold text-2xl">usuario no autenticado</div>
      </Unauthenticated>
      <Authenticated>
        <div className="font-bold text-2xl">usuario autenticado</div>
        <button onClick={handleSignOut} className="cursor-pointer rounded-md bg-blue-500 p-2 text-white">Sign Out</button>
      </Authenticated>
    </div>
  )
}

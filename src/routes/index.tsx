import { createFileRoute, redirect, useRouter } from "@tanstack/react-router"
import { authClient } from "@/lib/auth-client"


export const Route = createFileRoute("/")({
  beforeLoad: async (ctx) => {
    if (ctx.context.userId) {
      return redirect({ to: "/app" })
    }
  },
  component: App
})

function App() {
  const router = useRouter()

  // Using at the start of the app to create the first user
  const handleCreateUser = async () => {
    console.log("Creating user")
    const data = await authClient.signUp.email({
      email: "test@test.com",
      password: "test1234",
      name: "Test User"
    })
    console.log(data)
    if (data.error) {
      console.error(data.error)
    }
    if (data.data) {
      router.navigate({ to: "/app" })
    }
  }

  const handleSignIn = async () => {
    const data = await authClient.signIn.email({
      email: "test@test.com",
      password: "test1234"
    })
    console.log(data)
    if (data.error) {
      console.error(data.error)
    }
    if (data.data) {
      router.navigate({ to: "/app" })
    }
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center text-center">
      <h1>Hello World</h1>
      <div className="flex flex-col gap-2">
        <button
          onClick={handleCreateUser}
          className="cursor-pointer rounded-md bg-blue-500 p-2 text-white"
        >
          Create User
        </button>
        <button
          onClick={handleSignIn}
          className="cursor-pointer rounded-md bg-blue-500 p-2 text-white"
        >
          Sign In
        </button>
      </div>
    </div>
  )
}

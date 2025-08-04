import { createFileRoute } from "@tanstack/react-router"
import { createUser, signIn, signOut } from "./-funcs"

export const Route = createFileRoute("/")({
  component: App
})

function App() {
  const handleCreateUser = async () => {
    const data = await createUser()
    console.log(data)
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center text-center">
      <h1>Hello World</h1>
      <div className="flex flex-col gap-2">
        <button
          onClick={handleCreateUser}
          className="rounded-md bg-blue-500 p-2 text-white"
        >
          Create User
        </button>
        <button
          onClick={() => signIn()}
          className="rounded-md bg-blue-500 p-2 text-white"
        >
          Sign In
        </button>
        <button
          onClick={() => signOut()}
          className="rounded-md bg-blue-500 p-2 text-white"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}

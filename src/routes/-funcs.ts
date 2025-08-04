import { createServerFn } from "@tanstack/react-start"
import { authClient } from "@/lib/auth-client"

export const createUser = createServerFn({ type: "static" }).handler(
  async () => {
    const { data, error } = await authClient.signUp.email({
      email: "test@test.com",
      password: "test",
      name: "Test User"
    })

    if (error) {
      console.error(error)
    }

    console.log(data)
    return data
  }
)

export const signIn = createServerFn({ type: "static" }).handler(async () => {
  const { error } = await authClient.signIn.email({
    email: "test@test.com",
    password: "test"
  })

  if (error) {
    console.error(error)
  }

  return true
})

export const signOut = createServerFn({ type: "static" }).handler(async () => {
  const { error } = await authClient.signOut()

  if (error) {
    console.error(error)
  }

  return true
})

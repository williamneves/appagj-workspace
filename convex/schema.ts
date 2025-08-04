import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

export default defineSchema({
  users: defineTable({
    // Fields are optional
  }),
  products: defineTable({
    title: v.string(),
    imageId: v.string(),
    price: v.number()
  })
})

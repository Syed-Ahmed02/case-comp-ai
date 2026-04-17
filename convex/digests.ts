import { v } from "convex/values"
import { mutation, query, internalMutation } from "./_generated/server"

const topicCategory = v.union(
  v.literal("consulting"),
  v.literal("strategy"),
  v.literal("gtm"),
  v.literal("loyalty-retention"),
  v.literal("marketing"),
  v.literal("innovation"),
  v.literal("ai"),
  v.literal("industry"),
  v.literal("other"),
)

export const listRecent = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = Math.min(args.limit ?? 20, 100)
    return await ctx.db.query("digests").order("desc").take(limit)
  },
})

export const create = internalMutation({
  args: {
    title: v.string(),
    summary: v.string(),
    articleIds: v.array(v.id("articles")),
    tags: v.array(v.string()),
    category: v.optional(topicCategory),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("digests", args)
  },
})

export const remove = mutation({
  args: { id: v.id("digests") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
    return null
  },
})

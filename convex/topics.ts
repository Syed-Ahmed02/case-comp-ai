import { v } from "convex/values"
import { mutation, query, internalQuery } from "./_generated/server"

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

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("topics").order("asc").take(200)
  },
})

export const listEnabled = internalQuery({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("topics")
      .withIndex("by_enabled", (q) => q.eq("enabled", true))
      .take(200)
  },
})

export const create = mutation({
  args: {
    name: v.string(),
    query: v.string(),
    category: topicCategory,
    description: v.optional(v.string()),
    includeDomains: v.optional(v.array(v.string())),
    excludeDomains: v.optional(v.array(v.string())),
    freshnessDays: v.optional(v.number()),
    enabled: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("topics", {
      name: args.name,
      query: args.query,
      category: args.category,
      description: args.description,
      includeDomains: args.includeDomains,
      excludeDomains: args.excludeDomains,
      freshnessDays: args.freshnessDays ?? 14,
      enabled: args.enabled ?? true,
    })
  },
})

export const update = mutation({
  args: {
    id: v.id("topics"),
    name: v.optional(v.string()),
    query: v.optional(v.string()),
    category: v.optional(topicCategory),
    description: v.optional(v.string()),
    includeDomains: v.optional(v.array(v.string())),
    excludeDomains: v.optional(v.array(v.string())),
    freshnessDays: v.optional(v.number()),
    enabled: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args
    const patch: Record<string, unknown> = {}
    for (const [k, val] of Object.entries(rest)) {
      if (val !== undefined) patch[k] = val
    }
    await ctx.db.patch(id, patch)
    return null
  },
})

export const remove = mutation({
  args: { id: v.id("topics") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
    return null
  },
})

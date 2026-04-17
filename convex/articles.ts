import { v } from "convex/values"
import {
  mutation,
  query,
  internalMutation,
  internalQuery,
} from "./_generated/server"
import { internal } from "./_generated/api"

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

const sourceKind = v.union(
  v.literal("exa"),
  v.literal("rss"),
  v.literal("manual"),
)

export const listRecent = query({
  args: {
    limit: v.optional(v.number()),
    category: v.optional(topicCategory),
  },
  handler: async (ctx, args) => {
    const limit = Math.min(args.limit ?? 50, 200)
    if (args.category) {
      return await ctx.db
        .query("articles")
        .withIndex("by_category", (q) => q.eq("category", args.category))
        .order("desc")
        .take(limit)
    }
    return await ctx.db
      .query("articles")
      .withIndex("by_fetched_at")
      .order("desc")
      .take(limit)
  },
})

export const listByTopic = query({
  args: {
    topicId: v.id("topics"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = Math.min(args.limit ?? 50, 200)
    return await ctx.db
      .query("articles")
      .withIndex("by_topic", (q) => q.eq("topicId", args.topicId))
      .order("desc")
      .take(limit)
  },
})

export const findByCanonicalUrl = internalQuery({
  args: { canonicalUrl: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("articles")
      .withIndex("by_canonical_url", (q) =>
        q.eq("canonicalUrl", args.canonicalUrl),
      )
      .unique()
  },
})

export const upsertPublic = mutation({
  args: {
    topicId: v.optional(v.id("topics")),
    topicName: v.optional(v.string()),
    title: v.string(),
    url: v.string(),
    canonicalUrl: v.string(),
    domain: v.string(),
    author: v.optional(v.string()),
    publishedAt: v.optional(v.number()),
    fetchedAt: v.number(),
    sourceKind: sourceKind,
    excerpt: v.optional(v.string()),
    summary: v.optional(v.string()),
    whyItMatters: v.optional(v.string()),
    tags: v.array(v.string()),
    category: v.optional(topicCategory),
    score: v.optional(v.number()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<string> => {
    return (await ctx.runMutation(
      internal.articles.upsert,
      args,
    )) as unknown as string
  },
})

export const upsert = internalMutation({
  args: {
    topicId: v.optional(v.id("topics")),
    topicName: v.optional(v.string()),
    title: v.string(),
    url: v.string(),
    canonicalUrl: v.string(),
    domain: v.string(),
    author: v.optional(v.string()),
    publishedAt: v.optional(v.number()),
    fetchedAt: v.number(),
    sourceKind: sourceKind,
    excerpt: v.optional(v.string()),
    summary: v.optional(v.string()),
    whyItMatters: v.optional(v.string()),
    tags: v.array(v.string()),
    category: v.optional(topicCategory),
    score: v.optional(v.number()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("articles")
      .withIndex("by_canonical_url", (q) =>
        q.eq("canonicalUrl", args.canonicalUrl),
      )
      .unique()
    if (existing) {
      await ctx.db.patch(existing._id, {
        topicId: args.topicId ?? existing.topicId,
        topicName: args.topicName ?? existing.topicName,
        summary: args.summary ?? existing.summary,
        whyItMatters: args.whyItMatters ?? existing.whyItMatters,
        tags: args.tags.length ? args.tags : existing.tags,
        category: args.category ?? existing.category,
        score: args.score ?? existing.score,
      })
      return existing._id
    }
    return await ctx.db.insert("articles", args)
  },
})

export const remove = mutation({
  args: { id: v.id("articles") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
    return null
  },
})

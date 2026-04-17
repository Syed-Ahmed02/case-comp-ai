import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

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

export default defineSchema({
  topics: defineTable({
    name: v.string(),
    query: v.string(),
    category: topicCategory,
    description: v.optional(v.string()),
    includeDomains: v.optional(v.array(v.string())),
    excludeDomains: v.optional(v.array(v.string())),
    freshnessDays: v.optional(v.number()),
    enabled: v.boolean(),
  })
    .index("by_enabled", ["enabled"])
    .index("by_category", ["category"]),

  articles: defineTable({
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
  })
    .index("by_canonical_url", ["canonicalUrl"])
    .index("by_topic", ["topicId"])
    .index("by_fetched_at", ["fetchedAt"])
    .index("by_published_at", ["publishedAt"])
    .index("by_category", ["category"]),

  digests: defineTable({
    title: v.string(),
    summary: v.string(),
    articleIds: v.array(v.id("articles")),
    tags: v.array(v.string()),
    category: v.optional(topicCategory),
  }).index("by_category", ["category"]),
})

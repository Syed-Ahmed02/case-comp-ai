import type { Article, Topic } from "@/lib/types"
import { defaultTopics } from "./topics"
import { getConvexClient } from "./convex-client"
import { api, internal } from "@/convex/_generated/api"

// Unified store that prefers Convex (if NEXT_PUBLIC_CONVEX_URL is set) and
// falls back to an in-memory singleton. Keeping the interface uniform lets
// UI code and the ingestion pipeline run in both configurations.

interface MemoryState {
  topics: Topic[]
  articles: Article[]
}

const _memory: MemoryState = {
  topics: defaultTopics.map((t, i) => ({
    ...t,
    id: `seed-${i}`,
    createdAt: Date.now(),
  })),
  articles: [],
}

export async function listTopics(): Promise<Topic[]> {
  const client = getConvexClient()
  if (!client) return _memory.topics
  const rows = await client.query(api.topics.list, {})
  return rows.map((r) => ({
    id: r._id,
    name: r.name,
    query: r.query,
    category: r.category,
    description: r.description,
    includeDomains: r.includeDomains,
    excludeDomains: r.excludeDomains,
    freshnessDays: r.freshnessDays,
    enabled: r.enabled,
    createdAt: r._creationTime,
  }))
}

export async function listRecentArticles(limit = 50): Promise<Article[]> {
  const client = getConvexClient()
  if (!client) {
    return _memory.articles
      .slice()
      .sort((a, b) => b.fetchedAt - a.fetchedAt)
      .slice(0, limit)
  }
  const rows = await client.query(api.articles.listRecent, { limit })
  return rows.map(convexArticleToLocal)
}

export async function upsertArticle(article: Article): Promise<void> {
  const client = getConvexClient()
  if (!client) {
    const existingIdx = _memory.articles.findIndex(
      (a) => a.canonicalUrl === article.canonicalUrl,
    )
    if (existingIdx >= 0) {
      _memory.articles[existingIdx] = {
        ..._memory.articles[existingIdx],
        ...article,
      }
    } else {
      _memory.articles.push(article)
    }
    return
  }
  await client.mutation(internal.articles.upsert, {
    topicId: article.topicId as never,
    topicName: article.topicName,
    title: article.title,
    url: article.url,
    canonicalUrl: article.canonicalUrl,
    domain: article.domain,
    author: article.author,
    publishedAt: article.publishedAt,
    fetchedAt: article.fetchedAt,
    sourceKind: article.sourceKind,
    excerpt: article.excerpt,
    summary: article.summary,
    whyItMatters: article.whyItMatters,
    tags: article.tags,
    category: article.category,
    score: article.score,
    image: article.image,
  })
}

interface ConvexArticleDoc {
  _id: string
  _creationTime: number
  topicId?: string
  topicName?: string
  title: string
  url: string
  canonicalUrl: string
  domain: string
  author?: string
  publishedAt?: number
  fetchedAt: number
  sourceKind: Article["sourceKind"]
  excerpt?: string
  summary?: string
  whyItMatters?: string
  tags: string[]
  category?: Article["category"]
  score?: number
  image?: string
}

function convexArticleToLocal(r: ConvexArticleDoc): Article {
  return {
    id: r._id,
    topicId: r.topicId,
    topicName: r.topicName,
    title: r.title,
    url: r.url,
    canonicalUrl: r.canonicalUrl,
    domain: r.domain,
    author: r.author,
    publishedAt: r.publishedAt,
    fetchedAt: r.fetchedAt,
    sourceKind: r.sourceKind,
    excerpt: r.excerpt,
    summary: r.summary,
    whyItMatters: r.whyItMatters,
    tags: r.tags,
    category: r.category,
    score: r.score,
    image: r.image,
  }
}

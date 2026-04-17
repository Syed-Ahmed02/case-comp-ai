import type { Article, Topic, TopicCategory } from "@/lib/types"
import { exaSearch } from "./exa-search"
import { summarizeArticle } from "./summarize"
import { canonicalizeUrl, domainOf } from "./url"
import { listTopics, upsertArticle } from "./store"

export interface IngestResult {
  topicId?: string
  topicName: string
  fetched: number
  kept: number
  errors: string[]
}

export interface IngestRunSummary {
  startedAt: number
  finishedAt: number
  topicsRun: number
  totalFetched: number
  totalKept: number
  perTopic: IngestResult[]
}

function parseDate(s?: string): number | undefined {
  if (!s) return undefined
  const t = Date.parse(s)
  return Number.isFinite(t) ? t : undefined
}

export async function ingestTopic(topic: Topic): Promise<IngestResult> {
  const result: IngestResult = {
    topicId: topic.id,
    topicName: topic.name,
    fetched: 0,
    kept: 0,
    errors: [],
  }

  let results
  try {
    results = await exaSearch({
      query: topic.query,
      numResults: 8,
      freshnessDays: topic.freshnessDays,
      includeDomains: topic.includeDomains,
      excludeDomains: topic.excludeDomains,
    })
  } catch (err) {
    result.errors.push((err as Error).message)
    return result
  }

  result.fetched = results.length
  const seen = new Set<string>()

  for (const r of results) {
    if (!r.url || !r.title) continue
    const canonical = canonicalizeUrl(r.url)
    if (seen.has(canonical)) continue
    seen.add(canonical)

    const now = Date.now()
    const baseArticle: Article = {
      id: canonical,
      topicId: topic.id,
      topicName: topic.name,
      title: r.title,
      url: r.url,
      canonicalUrl: canonical,
      domain: domainOf(r.url),
      author: r.author,
      publishedAt: parseDate(r.publishedDate),
      fetchedAt: now,
      sourceKind: "exa",
      excerpt: r.summary ?? (r.text ? r.text.slice(0, 400) : undefined),
      tags: [],
      category: topic.category as TopicCategory,
      score: r.score,
      image: r.image,
    }

    const summary = await summarizeArticle({
      title: r.title,
      url: r.url,
      excerpt: r.summary,
      text: r.text,
    })

    const article: Article = {
      ...baseArticle,
      summary: summary?.summary ?? baseArticle.excerpt,
      whyItMatters: summary?.whyItMatters,
      tags: summary?.tags ?? [],
    }

    try {
      await upsertArticle(article)
      result.kept += 1
    } catch (err) {
      result.errors.push(`upsert ${canonical}: ${(err as Error).message}`)
    }
  }

  return result
}

export async function ingestAll(options?: {
  topicIds?: string[]
}): Promise<IngestRunSummary> {
  const startedAt = Date.now()
  const topics = (await listTopics()).filter((t) => {
    if (!t.enabled) return false
    if (options?.topicIds?.length) return options.topicIds.includes(t.id)
    return true
  })

  const perTopic: IngestResult[] = []
  for (const topic of topics) {
    const r = await ingestTopic(topic)
    perTopic.push(r)
  }

  return {
    startedAt,
    finishedAt: Date.now(),
    topicsRun: topics.length,
    totalFetched: perTopic.reduce((s, r) => s + r.fetched, 0),
    totalKept: perTopic.reduce((s, r) => s + r.kept, 0),
    perTopic,
  }
}

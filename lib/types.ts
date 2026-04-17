export type ItemKind =
  | "strategy-case"
  | "ai-use-case"
  | "signal"
  | "future-signal"
  | "playbook"
  | "stat"
  | "solution"

export interface StrategyCase {
  kind: "strategy-case"
  id: string // slug, e.g. "netflix-ad-tier"
  company: string
  title: string // short title for lists
  problem: string
  strategicMove: string
  valueProposition: string
  outcome: string
  sca: string
  pattern: string
  whyItMatters: string
  takeaway: string // one-sentence case-interview takeaway
  tags: string[]
  industry: string
}

export interface AIUseCase {
  kind: "ai-use-case"
  id: string
  company: string
  title: string
  function: string
  aiDoing: string
  valueProposition: string
  outcome: string
  sca: string
  pattern: string
  whyItMatters: string
  maturity: "Proven" | "Scaling" | "Experimental"
  tags: string[]
}

export interface Signal {
  kind: "signal"
  id: string
  company: string
  title: string // headline
  source: string
  what: string
  whyItMatters: string
  pattern: string
  region: string
  industry: string
  tags: string[]
}

export interface FutureSignal {
  kind: "future-signal"
  id: string
  title: string // prediction
  changing: string
  whyItMatters: string
  attribution: string | null
  attributionRole: string | null
  domain: string
  timeframe: string
  tags: string[]
}

export interface Playbook {
  kind: "playbook"
  id: string
  title: string
  description: string
  whenToUse: string
  examples: string[]
  pattern: string
  difficulty: "Easy" | "Medium" | "Hard" | "Very Hard"
  power: "Low" | "Medium" | "High" | "Very High"
  versatility: "Low" | "Medium" | "High"
  tags: string[]
}

export interface Stat {
  kind: "stat"
  id: string
  statLine: string
  source: string
  context: string
  competitionUse: string
  category: string
  topic: string
  tags: string[]
}

export interface Solution {
  kind: "solution"
  id: string
  title: string
  description: string
  problem: string
  valueProposition: string
  industries: string[]
  function: string
  examples: string[]
  tags: string[]
}

export type AnyItem =
  | StrategyCase
  | AIUseCase
  | Signal
  | FutureSignal
  | Playbook
  | Stat
  | Solution

export interface ReviewRef {
  kind: ItemKind
  id: string
  lastReviewedAt: number
  reviewCount: number
}

export interface ViewRef {
  kind: ItemKind
  id: string
  viewCount: number
  lastViewedAt: number
  pattern?: string
}

export interface SavedRef {
  kind: ItemKind
  id: string
  savedAt: number
}

// =============================================================================
// AI Aggregator content model
// =============================================================================
// These types describe the live/ingested side of the product (topics tracked,
// articles pulled in via Exa, AI-generated digests, and citations rendered in
// answers). They live alongside the static `AnyItem` library so we can mix
// curated and fresh content throughout the dashboard.

export type TopicCategory =
  | "consulting"
  | "strategy"
  | "gtm"
  | "loyalty-retention"
  | "marketing"
  | "innovation"
  | "ai"
  | "industry"
  | "other"

export interface Topic {
  id: string
  name: string
  query: string
  category: TopicCategory
  description?: string
  includeDomains?: string[]
  excludeDomains?: string[]
  freshnessDays?: number
  enabled: boolean
  createdAt: number
}

export type ArticleSourceKind = "exa" | "rss" | "manual"

export interface Article {
  id: string
  topicId?: string
  topicName?: string
  title: string
  url: string
  canonicalUrl: string
  domain: string
  author?: string
  publishedAt?: number
  fetchedAt: number
  sourceKind: ArticleSourceKind
  excerpt?: string
  summary?: string
  whyItMatters?: string
  tags: string[]
  category?: TopicCategory
  score?: number
  image?: string
}

export interface DigestItem {
  id: string
  createdAt: number
  title: string
  summary: string
  articleIds: string[]
  tags: string[]
  category?: TopicCategory
}

export interface Citation {
  title: string
  url: string
  domain: string
  publishedAt?: number
  excerpt?: string
  source: "web" | "library"
  libraryKind?: ItemKind
  libraryId?: string
}

export type AnswerMode = "library" | "web" | "hybrid"

export interface AskResponseMeta {
  mode: AnswerMode
  citations: Citation[]
  usedWebSearch: boolean
  model: string
}

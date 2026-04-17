import { webSearch } from "@exalabs/ai-sdk"
import type { ExaSearchConfig } from "@exalabs/ai-sdk"

// Thin wrapper around Exa's Vercel AI SDK tool, pre-configured for the kinds
// of results we care about in a case-comp knowledge tool. Consumers pass this
// into `streamText({ tools })` and/or `generateText({ tools })`.
export function caseCompWebSearch(options?: {
  numResults?: number
  freshnessDays?: number
  includeDomains?: string[]
  excludeDomains?: string[]
  category?: ExaSearchConfig["category"]
}) {
  const {
    numResults = 6,
    freshnessDays,
    includeDomains,
    excludeDomains,
    category,
  } = options ?? {}

  const startPublishedDate =
    freshnessDays && freshnessDays > 0
      ? new Date(Date.now() - freshnessDays * 24 * 60 * 60 * 1000).toISOString()
      : undefined

  return webSearch({
    numResults,
    type: "auto",
    category,
    startPublishedDate,
    includeDomains,
    excludeDomains,
    contents: {
      text: { maxCharacters: 2500 },
      livecrawl: "fallback",
    },
  })
}

export function hasExaKey() {
  return Boolean(process.env.EXA_API_KEY)
}

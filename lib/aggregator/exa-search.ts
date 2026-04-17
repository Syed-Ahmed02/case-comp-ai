// Direct Exa HTTP search used by the ingestion pipeline. Unlike the tool
// wrapper in lib/ai/exa.ts, this returns structured results we can persist
// to Convex (canonical URL, title, excerpt, published date, etc.).

export interface ExaResult {
  title: string
  url: string
  id?: string
  publishedDate?: string
  author?: string
  image?: string
  text?: string
  summary?: string
  score?: number
}

interface SearchArgs {
  query: string
  numResults?: number
  freshnessDays?: number
  includeDomains?: string[]
  excludeDomains?: string[]
  category?: string
}

export async function exaSearch(args: SearchArgs): Promise<ExaResult[]> {
  const apiKey = process.env.EXA_API_KEY
  if (!apiKey) throw new Error("EXA_API_KEY is not set")

  const body: Record<string, unknown> = {
    query: args.query,
    numResults: args.numResults ?? 8,
    type: "auto",
    contents: {
      text: { maxCharacters: 1500 },
      summary: true,
      livecrawl: "fallback",
    },
  }

  if (args.freshnessDays && args.freshnessDays > 0) {
    body.startPublishedDate = new Date(
      Date.now() - args.freshnessDays * 24 * 60 * 60 * 1000,
    ).toISOString()
  }
  if (args.includeDomains?.length) body.includeDomains = args.includeDomains
  if (args.excludeDomains?.length) body.excludeDomains = args.excludeDomains
  if (args.category) body.category = args.category

  const res = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const msg = await res.text().catch(() => "")
    throw new Error(`Exa search failed (${res.status}): ${msg}`)
  }

  const json = (await res.json()) as { results?: ExaResult[] }
  return json.results ?? []
}

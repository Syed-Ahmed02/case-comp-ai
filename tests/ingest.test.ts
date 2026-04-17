import { describe, expect, it } from "vitest"
import { canonicalizeUrl } from "@/lib/aggregator/url"

// Dedup logic is a simple Set over canonicalized URLs inside ingestTopic.
// We verify the contract here directly.
describe("ingest dedup via canonical URL", () => {
  it("treats tracking-param variants as the same article", () => {
    const a = canonicalizeUrl(
      "https://example.com/a?utm_source=x&utm_campaign=y",
    )
    const b = canonicalizeUrl("https://www.example.com/a/")
    const seen = new Set<string>()
    seen.add(a)
    expect(seen.has(b)).toBe(true)
  })

  it("keeps genuinely different URLs distinct", () => {
    const a = canonicalizeUrl("https://example.com/a")
    const b = canonicalizeUrl("https://example.com/b")
    expect(a).not.toBe(b)
  })
})

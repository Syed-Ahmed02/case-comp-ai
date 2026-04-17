import { describe, expect, it } from "vitest"
import { canonicalizeUrl, domainOf } from "@/lib/aggregator/url"

describe("canonicalizeUrl", () => {
  it("strips tracking params", () => {
    const input =
      "https://www.example.com/path?utm_source=rss&utm_medium=email&id=42"
    expect(canonicalizeUrl(input)).toBe("https://example.com/path?id=42")
  })

  it("removes hash fragments and www. prefix", () => {
    expect(canonicalizeUrl("https://www.Example.com/a#section")).toBe(
      "https://example.com/a",
    )
  })

  it("strips trailing slash on non-root path", () => {
    expect(canonicalizeUrl("https://example.com/blog/")).toBe(
      "https://example.com/blog",
    )
  })

  it("preserves non-tracking params", () => {
    expect(canonicalizeUrl("https://example.com/page?a=1&b=2")).toContain(
      "a=1",
    )
  })

  it("returns trimmed input on invalid URL", () => {
    expect(canonicalizeUrl(" not a url ")).toBe("not a url")
  })
})

describe("domainOf", () => {
  it("returns lowercase host without www.", () => {
    expect(domainOf("https://www.McKinsey.com/insights")).toBe("mckinsey.com")
  })
  it("returns empty string for invalid URL", () => {
    expect(domainOf("nope")).toBe("")
  })
})

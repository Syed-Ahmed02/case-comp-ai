import { ConvexHttpClient } from "convex/browser"

let _client: ConvexHttpClient | null = null

export function getConvexClient(): ConvexHttpClient | null {
  if (_client) return _client
  const url =
    process.env.NEXT_PUBLIC_CONVEX_URL ?? process.env.CONVEX_URL ?? ""
  if (!url) return null
  _client = new ConvexHttpClient(url)
  return _client
}

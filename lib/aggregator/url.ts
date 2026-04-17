const TRACKING_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "mc_cid",
  "mc_eid",
  "ref",
  "ref_src",
  "ref_url",
  "igshid",
  "source",
])

export function canonicalizeUrl(raw: string): string {
  try {
    const url = new URL(raw.trim())
    url.hash = ""
    const keep: [string, string][] = []
    for (const [k, v] of url.searchParams.entries()) {
      if (!TRACKING_PARAMS.has(k.toLowerCase())) keep.push([k, v])
    }
    url.search = ""
    for (const [k, v] of keep) url.searchParams.append(k, v)
    let host = url.hostname.toLowerCase()
    if (host.startsWith("www.")) host = host.slice(4)
    url.hostname = host
    let pathname = url.pathname
    if (pathname.length > 1 && pathname.endsWith("/")) {
      pathname = pathname.slice(0, -1)
    }
    url.pathname = pathname
    return url.toString()
  } catch {
    return raw.trim()
  }
}

export function domainOf(raw: string): string {
  try {
    const url = new URL(raw)
    let host = url.hostname.toLowerCase()
    if (host.startsWith("www.")) host = host.slice(4)
    return host
  } catch {
    return ""
  }
}

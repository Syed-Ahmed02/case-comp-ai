import type { AnyItem, ItemKind } from "@/lib/types"
import { strategyCases } from "./strategy-cases"
import { aiUseCases } from "./ai-use-cases"
import { signals } from "./signals"
import { futureSignals } from "./future-signals"
import { playbooks } from "./playbooks"
import { stats } from "./stats"
import { solutions } from "./solutions"

export { strategyCases, aiUseCases, signals, futureSignals, playbooks, stats, solutions }

function getUserItems(): AnyItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem("rtg:user-items")
    if (!raw) return []
    return JSON.parse(raw) as AnyItem[]
  } catch {
    return []
  }
}

export function getAllItems(): AnyItem[] {
  return [
    ...strategyCases,
    ...aiUseCases,
    ...signals,
    ...futureSignals,
    ...playbooks,
    ...stats,
    ...solutions,
    ...getUserItems(),
  ]
}

export function findItem(kind: ItemKind, id: string): AnyItem | undefined {
  return getAllItems().find((item) => item.kind === kind && item.id === id)
}

export function itemKey(item: { kind: ItemKind; id: string }): string {
  return `${item.kind}:${item.id}`
}

function searchable(item: AnyItem): string {
  const parts: string[] = [item.title ?? "", ...(item.tags ?? [])]
  switch (item.kind) {
    case "strategy-case":
      parts.push(
        item.company,
        item.problem,
        item.strategicMove,
        item.valueProposition,
        item.outcome,
        item.sca,
        item.pattern,
        item.whyItMatters,
        item.industry,
      )
      break
    case "ai-use-case":
      parts.push(
        item.company,
        item.function,
        item.aiDoing,
        item.valueProposition,
        item.outcome,
        item.sca,
        item.pattern,
        item.whyItMatters,
        item.maturity,
      )
      break
    case "signal":
      parts.push(
        item.company,
        item.source,
        item.what,
        item.whyItMatters,
        item.pattern,
        item.region,
        item.industry,
      )
      break
    case "future-signal":
      parts.push(
        item.changing,
        item.whyItMatters,
        item.attribution ?? "",
        item.attributionRole ?? "",
        item.domain,
        item.timeframe,
      )
      break
    case "playbook":
      parts.push(
        item.description,
        item.whenToUse,
        item.pattern,
        item.examples.join(" "),
        item.difficulty,
        item.power,
      )
      break
    case "stat":
      parts.push(
        item.statLine,
        item.source,
        item.context,
        item.competitionUse,
        item.category,
        item.topic,
      )
      break
    case "solution":
      parts.push(
        item.description,
        item.problem,
        item.valueProposition,
        item.function,
        item.examples.join(" "),
        item.industries.join(" "),
      )
      break
  }
  return parts.join(" ").toLowerCase()
}

export interface SearchResult {
  item: AnyItem
  score: number
}

export function searchAll(
  query: string,
  kindFilter?: ItemKind,
  boostPatterns?: string[],
): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)
  const items = kindFilter
    ? getAllItems().filter((i) => i.kind === kindFilter)
    : getAllItems()

  const results: SearchResult[] = []
  for (const item of items) {
    const haystack = searchable(item)
    let score = 0
    let matchedAll = true
    for (const term of terms) {
      if (!haystack.includes(term)) {
        matchedAll = false
        break
      }
      const title = "title" in item ? (item.title as string) : ""
      if (title.toLowerCase().includes(term)) score += 5
      if (item.tags?.some((t) => t.toLowerCase().includes(term))) score += 3
      score += 1
    }
    if (matchedAll) {
      if (
        boostPatterns &&
        boostPatterns.length > 0 &&
        "pattern" in item &&
        typeof item.pattern === "string" &&
        boostPatterns.includes(item.pattern)
      ) {
        score += 4
      }
      results.push({ item, score })
    }
  }
  return results.sort((a, b) => b.score - a.score)
}

export function buildAIContext(): string {
  const lines: string[] = []
  lines.push("# STRATEGY CASES")
  for (const c of strategyCases) {
    lines.push(
      `- ${c.company} — ${c.title} [${c.pattern}, ${c.industry}]: ${c.strategicMove} Outcome: ${c.outcome} SCA: ${c.sca}`,
    )
  }
  lines.push("\n# AI USE CASES")
  for (const c of aiUseCases) {
    lines.push(
      `- ${c.company} — ${c.title} [${c.pattern}, ${c.function}, ${c.maturity}]: ${c.aiDoing} Outcome: ${c.outcome} SCA: ${c.sca}`,
    )
  }
  lines.push("\n# MARKET SIGNALS")
  for (const s of signals) {
    lines.push(
      `- ${s.company} — ${s.title} [${s.pattern}, ${s.industry}]: ${s.what} Why: ${s.whyItMatters}`,
    )
  }
  lines.push("\n# FUTURE SIGNALS")
  for (const f of futureSignals) {
    lines.push(
      `- ${f.title} [${f.domain}, ${f.timeframe}${f.attribution ? `, ${f.attribution}` : ""}]: ${f.changing} Why: ${f.whyItMatters}`,
    )
  }
  lines.push("\n# PLAYBOOKS")
  for (const p of playbooks) {
    lines.push(
      `- ${p.title} [${p.pattern}, power ${p.power}, difficulty ${p.difficulty}]: ${p.description} When: ${p.whenToUse} Examples: ${p.examples.join(", ")}`,
    )
  }
  lines.push("\n# KEY STATS")
  for (const s of stats) {
    lines.push(
      `- [${s.category}/${s.topic}] ${s.statLine} (Source: ${s.source}) → Use for: ${s.competitionUse}`,
    )
  }
  lines.push("\n# SOLUTIONS & TOOLS")
  for (const s of solutions) {
    lines.push(
      `- ${s.title} [${s.function}, ${s.industries.join("/")}]: ${s.description} Use when: ${s.problem} Examples: ${s.examples.join(", ")}`,
    )
  }
  return lines.join("\n")
}

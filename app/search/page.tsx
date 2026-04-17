"use client"

import { useEffect, useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Search,
  Bookmark,
  Building2,
  Layers,
  Sparkles,
  User,
  Radio,
  Command,
  BarChart2,
  Wrench,
  Newspaper,
  ExternalLink,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { searchAll, getAllItems } from "@/lib/data"
import { useSaved } from "@/hooks/use-saved"
import { DetailModal } from "@/components/detail-modal"
import type { AnyItem, Article, ItemKind } from "@/lib/types"

type SearchKind = ItemKind | "all" | "article"

interface CategoryDef {
  label: string
  kind: SearchKind
  icon: typeof Search
}

const categoryDefs: CategoryDef[] = [
  { label: "All", kind: "all", icon: Search },
  { label: "Feed", kind: "article", icon: Newspaper },
  { label: "Strategy Cases", kind: "strategy-case", icon: Building2 },
  { label: "AI Use Cases", kind: "ai-use-case", icon: Sparkles },
  { label: "Signals", kind: "signal", icon: Radio },
  { label: "Future Signals", kind: "future-signal", icon: User },
  { label: "Playbooks", kind: "playbook", icon: Layers },
  { label: "Stats", kind: "stat", icon: BarChart2 },
  { label: "Solutions", kind: "solution", icon: Wrench },
]

const suggestedQueries = [
  "vertical integration",
  "subscription bundling",
  "freemium conversion",
  "ecosystem lock-in",
  "pricing power",
  "AI automation",
]

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [selectedKind, setSelectedKind] = useState<SearchKind>("all")
  const [activeItem, setActiveItem] = useState<AnyItem | null>(null)
  const [articles, setArticles] = useState<Article[]>([])
  const { isSaved, toggle } = useSaved()

  useEffect(() => {
    let cancelled = false
    fetch("/api/feed?limit=100")
      .then((r) => (r.ok ? r.json() : { articles: [] }))
      .then((j: { articles?: Article[] }) => {
        if (!cancelled) setArticles(j.articles ?? [])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const totals = useMemo(() => {
    const all = getAllItems()
    const totals: Record<SearchKind, number> = {
      all: all.length + articles.length,
      article: articles.length,
      "strategy-case": 0,
      "ai-use-case": 0,
      signal: 0,
      "future-signal": 0,
      playbook: 0,
      stat: 0,
      solution: 0,
    }
    for (const item of all) totals[item.kind]++
    return totals
  }, [articles.length])

  const libResults = useMemo(() => {
    const q = query.trim()
    if (!q) return []
    const all = searchAll(q)
    if (selectedKind === "all") return all
    if (selectedKind === "article") return []
    return all.filter((r) => r.item.kind === selectedKind)
  }, [query, selectedKind])

  const articleResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    if (selectedKind !== "all" && selectedKind !== "article") return []
    const terms = q.split(/\s+/).filter(Boolean)
    return articles.filter((a) => {
      const hay = [
        a.title,
        a.summary ?? "",
        a.excerpt ?? "",
        a.whyItMatters ?? "",
        a.domain,
        a.topicName ?? "",
        (a.tags ?? []).join(" "),
      ]
        .join(" ")
        .toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [articles, query, selectedKind])

  const totalResultCount = libResults.length + articleResults.length

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Search</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Find cases, patterns, AI use cases, and signals
          </p>
        </div>

        {/* Search Box */}
        <div className="relative mb-6">
          <div className="absolute left-5 top-1/2 -translate-y-1/2">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search companies, patterns, industries, AI use cases..."
            className="w-full rounded-lg border border-border bg-card py-4 pl-14 pr-20 text-base text-foreground shadow-sm placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
            autoFocus
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <kbd className="hidden sm:flex items-center gap-1 rounded border border-border bg-secondary px-2 py-1 text-[10px] font-mono text-muted-foreground">
              <Command className="h-3 w-3" />K
            </kbd>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categoryDefs.map((cat) => (
            <button
              key={cat.kind}
              onClick={() => setSelectedKind(cat.kind)}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors border",
                selectedKind === cat.kind
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/50",
              )}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
              <span className="text-xs opacity-70">({totals[cat.kind]})</span>
            </button>
          ))}
        </div>

        {!query.trim() ? (
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Try searching for
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQueries.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground hover:bg-secondary"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : totalResultCount === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
            <p className="text-sm font-medium text-foreground">No results for &quot;{query}&quot;</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Try different keywords or select a different category.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-3 text-xs text-muted-foreground">
              {totalResultCount} {totalResultCount === 1 ? "result" : "results"}
            </p>

            {articleResults.length > 0 && (
              <div className="mb-4 space-y-3">
                {(selectedKind === "all" || selectedKind === "article") && (
                  <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    From the feed
                  </p>
                )}
                {articleResults.map((a) => (
                  <a
                    key={a.id}
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="outline"
                        className="bg-secondary text-muted-foreground border-border text-[10px]"
                      >
                        Article
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">{a.domain}</span>
                      {a.topicName && (
                        <span className="text-[11px] text-muted-foreground">• {a.topicName}</span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <h3 className="text-sm font-medium text-foreground group-hover:text-primary">
                        {a.title}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 mt-0.5 text-muted-foreground shrink-0" />
                    </div>
                    {(a.summary ?? a.excerpt) && (
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {a.summary ?? a.excerpt}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            )}

            {libResults.length > 0 && articleResults.length > 0 && (
              <p className="mb-3 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                From the library
              </p>
            )}
            <div className="space-y-3">
              {libResults.map(({ item }) => {
                const saved = isSaved(item.kind, item.id)
                return (
                  <article
                    key={`${item.kind}:${item.id}`}
                    onClick={() => setActiveItem(item)}
                    className="group flex items-start justify-between gap-4 rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md cursor-pointer"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          variant="outline"
                          className="bg-secondary text-muted-foreground border-border text-[10px]"
                        >
                          {kindLabel(item.kind)}
                        </Badge>
                        {"company" in item && (
                          <span className="text-xs text-muted-foreground">{item.company}</span>
                        )}
                        {"attribution" in item && item.attribution && (
                          <span className="text-xs text-muted-foreground">{item.attribution}</span>
                        )}
                        {"pattern" in item && (
                          <Badge
                            variant="outline"
                            className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                          >
                            {item.pattern}
                          </Badge>
                        )}
                      </div>
                      <h3 className="mt-2 text-sm font-medium text-foreground">{item.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                        {snippet(item)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggle(item.kind, item.id)
                      }}
                      aria-label={saved ? "Remove from saved" : "Save"}
                      className={cn(
                        "h-7 w-7 p-0 shrink-0",
                        saved ? "text-primary" : "text-muted-foreground hover:text-primary",
                      )}
                    >
                      <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                    </Button>
                  </article>
                )
              })}
            </div>
          </>
        )}
      </div>

      <DetailModal
        item={activeItem}
        open={!!activeItem}
        onOpenChange={(open) => !open && setActiveItem(null)}
      />
    </DashboardLayout>
  )
}

function kindLabel(kind: ItemKind): string {
  switch (kind) {
    case "strategy-case":
      return "Strategy Case"
    case "ai-use-case":
      return "AI Use Case"
    case "signal":
      return "Signal"
    case "future-signal":
      return "Future Signal"
    case "playbook":
      return "Playbook"
    case "stat":
      return "Stat"
    case "solution":
      return "Solution"
  }
}

function snippet(item: AnyItem): string {
  switch (item.kind) {
    case "strategy-case":
      return item.strategicMove
    case "ai-use-case":
      return item.aiDoing
    case "signal":
      return item.what
    case "future-signal":
      return item.changing
    case "playbook":
      return item.description
    case "stat":
      return item.competitionUse
    case "solution":
      return item.description
  }
}

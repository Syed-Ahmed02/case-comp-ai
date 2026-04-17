"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Newspaper, RefreshCw } from "lucide-react"
import { useFeed } from "@/hooks/use-feed"
import { categoryLabels } from "@/lib/aggregator/topics"
import type { TopicCategory } from "@/lib/types"
import { cn } from "@/lib/utils"

function timeAgo(ts?: number): string {
  if (!ts) return ""
  const diff = Date.now() - ts
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

export default function FeedPage() {
  const { articles, loading, refreshing, error, refresh } = useFeed(100)
  const [filter, setFilter] = useState<TopicCategory | "all">("all")

  const categories = useMemo(() => {
    const set = new Set<TopicCategory>()
    for (const a of articles) if (a.category) set.add(a.category)
    return Array.from(set)
  }, [articles])

  const filtered = useMemo(() => {
    if (filter === "all") return articles
    return articles.filter((a) => a.category === filter)
  }, [articles, filter])

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Newspaper className="h-4 w-4 text-primary" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Feed
              </h1>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Fresh articles aggregated from tracked topics via Exa + AI summaries.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            disabled={refreshing}
            className="gap-1.5"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
            {refreshing ? "Refreshing…" : "Refresh"}
          </Button>
        </div>

        {categories.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter("all")}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium",
                filter === "all"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:text-foreground",
              )}
            >
              All ({articles.length})
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium",
                  filter === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:text-foreground",
                )}
              >
                {categoryLabels[c]}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-xs text-destructive">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
            <p className="text-sm font-medium text-foreground">
              No articles yet.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Click Refresh to pull fresh articles. Requires OPENROUTER_API_KEY and EXA_API_KEY.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((a) => (
              <a
                key={a.id}
                href={a.url}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  {a.category && (
                    <Badge
                      variant="outline"
                      className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                    >
                      {categoryLabels[a.category]}
                    </Badge>
                  )}
                  <span className="text-[11px] text-muted-foreground">
                    {a.domain}
                  </span>
                  {a.topicName && (
                    <span className="text-[11px] text-muted-foreground">
                      • {a.topicName}
                    </span>
                  )}
                  <span className="text-[11px] text-muted-foreground">
                    • {timeAgo(a.publishedAt ?? a.fetchedAt)}
                  </span>
                </div>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="text-sm font-medium text-foreground group-hover:text-primary">
                    {a.title}
                  </h3>
                  <ExternalLink className="h-3.5 w-3.5 mt-0.5 text-muted-foreground shrink-0" />
                </div>
                {(a.summary ?? a.excerpt) && (
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {a.summary ?? a.excerpt}
                  </p>
                )}
                {a.whyItMatters && (
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    <span className="text-foreground font-medium">
                      Why it matters:
                    </span>{" "}
                    {a.whyItMatters}
                  </p>
                )}
                {a.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {a.tags.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

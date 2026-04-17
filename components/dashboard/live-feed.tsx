"use client"

import Link from "next/link"
import { ArrowRight, Newspaper, RefreshCw, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useFeed } from "@/hooks/use-feed"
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

export function LiveFeed({ limit = 6 }: { limit?: number }) {
  const { articles, loading, refreshing, error, refresh } = useFeed(limit)

  return (
    <section className="rounded-lg border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Newspaper className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Live Feed</h2>
            <p className="text-xs text-muted-foreground">
              Fresh articles from tracked topics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={refresh}
            disabled={refreshing}
            className="gap-1.5 text-xs"
            aria-label="Refresh feed"
          >
            <RefreshCw className={cn("h-3 w-3", refreshing && "animate-spin")} />
            {refreshing ? "Refreshing" : "Refresh"}
          </Button>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Link href="/feed">
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="divide-y divide-border">
        {error && (
          <p className="px-5 py-4 text-xs text-destructive">{error}</p>
        )}
        {loading ? (
          <p className="px-5 py-6 text-xs text-muted-foreground">Loading…</p>
        ) : articles.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm text-foreground">No articles yet.</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Click Refresh to pull fresh articles via Exa + OpenRouter.
            </p>
          </div>
        ) : (
          articles.slice(0, limit).map((a) => (
            <a
              key={a.id}
              href={a.url}
              target="_blank"
              rel="noreferrer"
              className="group block px-5 py-4 transition-colors hover:bg-secondary/50"
            >
              <div className="flex items-center gap-2 flex-wrap">
                {a.category && (
                  <Badge
                    variant="outline"
                    className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                  >
                    {a.category}
                  </Badge>
                )}
                <span className="text-[11px] text-muted-foreground">
                  {a.domain}
                </span>
                <span className="text-[11px] text-muted-foreground">•</span>
                <span className="text-[11px] text-muted-foreground">
                  {timeAgo(a.publishedAt ?? a.fetchedAt)}
                </span>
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
              {a.whyItMatters && (
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  <span className="text-foreground font-medium">Why it matters:</span>{" "}
                  {a.whyItMatters}
                </p>
              )}
            </a>
          ))
        )}
      </div>
    </section>
  )
}

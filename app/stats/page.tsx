"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Input } from "@/components/ui/input"
import { Search, BarChart2, Copy, Check, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { stats } from "@/lib/data"
import { useSaved } from "@/hooks/use-saved"
import type { Stat } from "@/lib/types"

const CATEGORIES = ["All", "HR", "Marketing", "M&A", "Customer", "Operations", "AI", "General"]

export default function StatsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const { isSaved, toggle } = useSaved()

  const filteredStats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return stats.filter((s) => {
      if (selectedCategory !== "All" && s.category !== selectedCategory) return false
      if (!q) return true
      return (
        s.statLine.toLowerCase().includes(q) ||
        s.source.toLowerCase().includes(q) ||
        s.context.toLowerCase().includes(q) ||
        s.competitionUse.toLowerCase().includes(q) ||
        s.topic.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, searchQuery])

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Stats Arsenal</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Competition-ready statistics with context and exactly how to use them
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search stats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border shadow-sm"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
              selectedCategory === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/50",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mb-4 text-xs text-muted-foreground">
        {filteredStats.length} {filteredStats.length === 1 ? "stat" : "stats"}
      </p>

      {filteredStats.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredStats.map((s) => (
            <StatCard
              key={s.id}
              stat={s}
              saved={isSaved("stat", s.id)}
              onToggleSave={() => toggle("stat", s.id)}
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}

function StatCard({
  stat,
  saved,
  onToggleSave,
}: {
  stat: Stat
  saved: boolean
  onToggleSave: () => void
}) {
  const [copied, setCopied] = useState(false)

  function handleCopy(e: React.MouseEvent) {
    e.stopPropagation()
    navigator.clipboard.writeText(`${stat.statLine} — ${stat.source}`).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <article className="group flex flex-col rounded-lg border border-border bg-card shadow-sm transition-all hover:border-accent/50 hover:shadow-md">
      <div className="flex-1 p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              {stat.category}
            </span>
            <span className="text-[11px] text-muted-foreground">{stat.source}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSave}
            className={cn(
              "h-7 w-7 p-0 shrink-0 transition-opacity",
              saved
                ? "text-accent opacity-100"
                : "text-muted-foreground hover:text-accent opacity-0 group-hover:opacity-100",
            )}
          >
            <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
          </Button>
        </div>

        <p className="text-base font-semibold text-foreground leading-snug">{stat.statLine}</p>

        <p className="text-sm text-muted-foreground leading-relaxed">{stat.context}</p>

        <div className="rounded-md border-l-2 border-accent bg-accent/5 px-3.5 py-3">
          <div className="flex items-center gap-1.5 mb-1">
            <BarChart2 className="h-3 w-3 text-accent" />
            <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
              Use in competition
            </p>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed">{stat.competitionUse}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border px-5 py-3 bg-secondary/30">
        <div className="flex flex-wrap gap-1.5">
          {stat.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground gap-1.5"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-green-600" />
              <span className="text-green-600">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </Button>
      </div>
    </article>
  )
}

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <p className="text-sm font-medium text-foreground">No stats match</p>
      <p className="mt-1 text-xs text-muted-foreground">Try a different category or search term.</p>
    </div>
  )
}

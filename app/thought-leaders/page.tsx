"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bookmark } from "lucide-react"
import { cn } from "@/lib/utils"
import { futureSignals } from "@/lib/data"
import { useSaved } from "@/hooks/use-saved"
import { DetailModal } from "@/components/detail-modal"
import type { FutureSignal } from "@/lib/types"

const timeframeColors: Record<string, string> = {
  "Happening now": "bg-destructive/10 text-destructive border-destructive/20",
  "1-3 years": "bg-accent/15 text-accent border-accent/30",
  "3-5 years": "bg-primary/10 text-primary border-primary/20",
  "3-7 years": "bg-primary/10 text-primary border-primary/20",
  "5-10 years": "bg-chart-3/15 text-chart-3 border-chart-3/30",
}

export default function FutureSignalsPage() {
  const [selectedDomain, setSelectedDomain] = useState("All Domains")
  const [selectedTimeframe, setSelectedTimeframe] = useState("All Timeframes")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeItem, setActiveItem] = useState<FutureSignal | null>(null)
  const { isSaved, toggle } = useSaved()

  const domains = useMemo(
    () => ["All Domains", ...Array.from(new Set(futureSignals.map((f) => f.domain)))],
    [],
  )
  const timeframes = useMemo(
    () => ["All Timeframes", ...Array.from(new Set(futureSignals.map((f) => f.timeframe)))],
    [],
  )

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return futureSignals.filter((f) => {
      if (selectedDomain !== "All Domains" && f.domain !== selectedDomain) return false
      if (selectedTimeframe !== "All Timeframes" && f.timeframe !== selectedTimeframe) return false
      if (!q) return true
      return (
        f.title.toLowerCase().includes(q) ||
        f.changing.toLowerCase().includes(q) ||
        f.whyItMatters.toLowerCase().includes(q) ||
        (f.attribution ?? "").toLowerCase().includes(q) ||
        f.domain.toLowerCase().includes(q)
      )
    })
  }, [selectedDomain, selectedTimeframe, searchQuery])

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Future Signals</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Where strategy, competition, and business models are heading
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search predictions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border shadow-sm"
          />
        </div>
        <select
          className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm"
          value={selectedTimeframe}
          onChange={(e) => setSelectedTimeframe(e.target.value)}
        >
          {timeframes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {domains.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDomain(d)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
              selectedDomain === d
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/50",
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <p className="mb-4 text-xs text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "prediction" : "predictions"}
      </p>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((item) => {
            const saved = isSaved("future-signal", item.id)
            return (
              <article
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px]",
                        timeframeColors[item.timeframe] ?? "bg-secondary text-muted-foreground border-border",
                      )}
                    >
                      {item.timeframe}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">{item.domain}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggle("future-signal", item.id)
                    }}
                    aria-label={saved ? "Remove from saved" : "Save"}
                    className={cn(
                      "h-7 w-7 p-0 shrink-0",
                      saved ? "text-accent" : "text-muted-foreground hover:text-accent",
                    )}
                  >
                    <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                  </Button>
                </div>

                <h3 className="mt-3 text-base font-semibold text-foreground leading-snug">
                  {item.title}
                </h3>

                <div className="mt-4 space-y-3 flex-1">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                      What&apos;s changing
                    </p>
                    <p className="mt-1 text-sm text-foreground/90 leading-relaxed">{item.changing}</p>
                  </div>
                  <div className="rounded-lg bg-accent/5 px-3 py-2.5 border-l-2 border-accent">
                    <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                      Why it matters
                    </p>
                    <p className="mt-1 text-sm text-foreground leading-relaxed">{item.whyItMatters}</p>
                  </div>
                </div>

                {item.attribution && (
                  <div className="mt-4 pt-3 border-t border-border">
                    <p className="text-xs text-foreground font-medium">{item.attribution}</p>
                    <p className="text-[11px] text-muted-foreground">{item.attributionRole}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      <DetailModal
        item={activeItem}
        open={!!activeItem}
        onOpenChange={(open) => !open && setActiveItem(null)}
      />
    </DashboardLayout>
  )
}

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <p className="text-sm font-medium text-foreground">No predictions match</p>
      <p className="mt-1 text-xs text-muted-foreground">Try a different domain, timeframe, or search term.</p>
    </div>
  )
}

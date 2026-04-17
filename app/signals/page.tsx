"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Search, Bookmark, Building2, Globe } from "lucide-react"
import { signals } from "@/lib/data"
import { useSaved } from "@/hooks/use-saved"
import { DetailModal } from "@/components/detail-modal"
import type { Signal } from "@/lib/types"

export default function SignalsPage() {
  const [selectedPattern, setSelectedPattern] = useState("All Patterns")
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeItem, setActiveItem] = useState<Signal | null>(null)
  const { isSaved, toggle } = useSaved()

  const patterns = useMemo(
    () => ["All Patterns", ...Array.from(new Set(signals.map((s) => s.pattern)))],
    [],
  )
  const industries = useMemo(
    () => ["All Industries", ...Array.from(new Set(signals.map((s) => s.industry)))],
    [],
  )

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return signals.filter((s) => {
      if (selectedPattern !== "All Patterns" && s.pattern !== selectedPattern) return false
      if (selectedIndustry !== "All Industries" && s.industry !== selectedIndustry) return false
      if (!q) return true
      return (
        s.company.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.what.toLowerCase().includes(q) ||
        s.whyItMatters.toLowerCase().includes(q) ||
        s.pattern.toLowerCase().includes(q) ||
        s.industry.toLowerCase().includes(q)
      )
    })
  }, [selectedPattern, selectedIndustry, searchQuery])

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Signals</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Strategic moves in the market, with the pattern behind each one
        </p>
      </div>

      {/* Search + Industry */}
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search signals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border shadow-sm"
          />
        </div>
        <select
          className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm"
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
        >
          {industries.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {/* Pattern Chips */}
      <div className="mb-6 flex flex-wrap gap-2">
        {patterns.map((p) => (
          <button
            key={p}
            onClick={() => setSelectedPattern(p)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
              selectedPattern === p
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/50",
            )}
          >
            {p}
          </button>
        ))}
      </div>

      <p className="mb-4 text-xs text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "signal" : "signals"}
      </p>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {filtered.map((s) => {
            const saved = isSaved("signal", s.id)
            return (
              <article
                key={s.id}
                onClick={() => setActiveItem(s)}
                className="group rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Building2 className="h-3 w-3" />
                        <span className="font-medium text-foreground">{s.company}</span>
                      </div>
                      <span className="text-border">•</span>
                      <span className="text-xs text-muted-foreground">{s.source}</span>
                      <span className="text-border">•</span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Globe className="h-3 w-3" />
                        <span>{s.region}</span>
                      </div>
                    </div>

                    <h3 className="mt-2 text-base font-semibold text-foreground leading-snug">
                      {s.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                      {s.what}
                    </p>

                    <div className="mt-3 rounded-md bg-accent/5 px-3 py-2.5 border-l-2 border-accent">
                      <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                        Why it matters
                      </p>
                      <p className="mt-1 text-sm text-foreground leading-relaxed">{s.whyItMatters}</p>
                    </div>

                    <div className="mt-3 flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground/80">
                        {s.pattern}
                      </span>
                      <span className="text-[11px] text-muted-foreground">{s.industry}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggle("signal", s.id)
                    }}
                    aria-label={saved ? "Remove from saved" : "Save"}
                    className={cn(
                      "h-8 w-8 p-0 shrink-0",
                      saved ? "text-primary" : "text-muted-foreground hover:text-primary",
                    )}
                  >
                    <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                  </Button>
                </div>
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
      <p className="text-sm font-medium text-foreground">No signals match</p>
      <p className="mt-1 text-xs text-muted-foreground">Try a different pattern, industry, or search term.</p>
    </div>
  )
}

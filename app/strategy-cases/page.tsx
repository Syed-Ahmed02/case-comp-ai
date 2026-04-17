"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bookmark, Shield, Lightbulb, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import { strategyCases } from "@/lib/data"
import { useSaved } from "@/hooks/use-saved"
import { DetailModal } from "@/components/detail-modal"
import type { StrategyCase } from "@/lib/types"

export default function StrategyCasesPage() {
  const [selectedPattern, setSelectedPattern] = useState("All Patterns")
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeItem, setActiveItem] = useState<StrategyCase | null>(null)
  const { isSaved, toggle } = useSaved()

  const patterns = useMemo(
    () => ["All Patterns", ...Array.from(new Set(strategyCases.map((c) => c.pattern)))],
    [],
  )
  const industries = useMemo(
    () => ["All Industries", ...Array.from(new Set(strategyCases.map((c) => c.industry)))],
    [],
  )

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return strategyCases.filter((c) => {
      if (selectedPattern !== "All Patterns" && c.pattern !== selectedPattern) return false
      if (selectedIndustry !== "All Industries" && c.industry !== selectedIndustry) return false
      if (!q) return true
      return (
        c.company.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.pattern.toLowerCase().includes(q) ||
        c.problem.toLowerCase().includes(q) ||
        c.strategicMove.toLowerCase().includes(q) ||
        c.sca.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [selectedPattern, selectedIndustry, searchQuery])

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Strategy Cases</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Real competitive moves, broken down into reusable patterns
        </p>
      </div>

      {/* Search */}
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search cases..."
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

      {/* Pattern Quick Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {patterns.map((pattern) => (
          <button
            key={pattern}
            onClick={() => setSelectedPattern(pattern)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
              selectedPattern === pattern
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/50",
            )}
          >
            {pattern}
          </button>
        ))}
      </div>

      {/* Result count */}
      <p className="mb-4 text-xs text-muted-foreground">
        {filteredCases.length} {filteredCases.length === 1 ? "case" : "cases"}
      </p>

      {filteredCases.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCases.map((c) => {
            const saved = isSaved("strategy-case", c.id)
            return (
              <article
                key={c.id}
                onClick={() => setActiveItem(c)}
                className="group flex flex-col rounded-lg border border-border bg-card text-left shadow-sm transition-all hover:border-accent/50 hover:shadow-md cursor-pointer focus-within:ring-2 focus-within:ring-accent/30"
              >
                <button
                  type="button"
                  onClick={() => setActiveItem(c)}
                  className="sr-only"
                  aria-label={`Open ${c.company} case`}
                />
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-foreground">{c.company}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggle("strategy-case", c.id)
                      }}
                      aria-label={saved ? "Remove from saved" : "Save"}
                      className={cn(
                        "h-7 w-7 p-0 transition-opacity",
                        saved
                          ? "text-accent opacity-100"
                          : "text-muted-foreground hover:text-accent opacity-0 group-hover:opacity-100",
                      )}
                    >
                      <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                    </Button>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    <Field label="Problem">{c.problem}</Field>
                    <Field label="Strategic Move" emphasize>{c.strategicMove}</Field>

                    <div className="rounded-md bg-accent/5 px-3.5 py-3 border border-accent/30">
                      <div className="flex items-center gap-1.5">
                        <Target className="h-3.5 w-3.5 text-accent" />
                        <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                          Value Proposition
                        </p>
                      </div>
                      <p className="mt-1.5 text-sm text-foreground font-medium leading-relaxed">
                        {c.valueProposition}
                      </p>
                    </div>

                    <div className="rounded-md bg-secondary/60 px-3.5 py-3 border-l-2 border-foreground/60">
                      <p className="text-[10px] uppercase tracking-wider text-foreground/70 font-semibold">
                        Outcome
                      </p>
                      <p className="mt-1 text-sm text-foreground font-semibold leading-relaxed">
                        {c.outcome}
                      </p>
                    </div>

                    <div className="rounded-md bg-primary/5 px-3.5 py-3 border border-primary/30 shadow-sm">
                      <div className="flex items-center gap-1.5">
                        <Shield className="h-3.5 w-3.5 text-primary" />
                        <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">
                          Sustainable Competitive Advantage
                        </p>
                      </div>
                      <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">{c.sca}</p>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Pattern
                      </span>
                      <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground/80">
                        {c.pattern}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border bg-accent/5 px-5 py-3.5">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                        What this teaches
                      </p>
                      <p className="mt-0.5 text-sm text-foreground leading-snug">{c.takeaway}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border px-5 py-3 bg-secondary/30">
                  <div className="flex flex-wrap gap-1.5">
                    {c.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground/70">
                    {c.industry}
                  </span>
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

function Field({
  label,
  children,
  emphasize,
}: {
  label: string
  children: React.ReactNode
  emphasize?: boolean
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</p>
      <p
        className={cn(
          "mt-1 text-sm leading-relaxed",
          emphasize ? "text-foreground" : "text-foreground/90",
        )}
      >
        {children}
      </p>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <p className="text-sm font-medium text-foreground">No cases match</p>
      <p className="mt-1 text-xs text-muted-foreground">Try a different pattern, industry, or search term.</p>
    </div>
  )
}

"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bookmark, Building2, Shield, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import { aiUseCases } from "@/lib/data"
import { useSaved } from "@/hooks/use-saved"
import { DetailModal } from "@/components/detail-modal"
import type { AIUseCase } from "@/lib/types"

const maturityColors = {
  Proven: "bg-chart-3/15 text-chart-3 border-chart-3/30",
  Scaling: "bg-accent/15 text-accent border-accent/30",
  Experimental: "bg-secondary text-muted-foreground border-border",
}

export default function AIUseCasesPage() {
  const [selectedFunction, setSelectedFunction] = useState("All Functions")
  const [selectedPattern, setSelectedPattern] = useState("All Patterns")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeItem, setActiveItem] = useState<AIUseCase | null>(null)
  const { isSaved, toggle } = useSaved()

  const functions = useMemo(
    () => ["All Functions", ...Array.from(new Set(aiUseCases.map((c) => c.function)))],
    [],
  )
  const patterns = useMemo(
    () => ["All Patterns", ...Array.from(new Set(aiUseCases.map((c) => c.pattern)))],
    [],
  )

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return aiUseCases.filter((c) => {
      if (selectedFunction !== "All Functions" && c.function !== selectedFunction) return false
      if (selectedPattern !== "All Patterns" && c.pattern !== selectedPattern) return false
      if (!q) return true
      return (
        c.company.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.aiDoing.toLowerCase().includes(q) ||
        c.pattern.toLowerCase().includes(q) ||
        c.sca.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [selectedFunction, selectedPattern, searchQuery])

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">AI Use Cases</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          How real companies are using AI, and why it works
        </p>
      </div>

      {/* Search + Function dropdown */}
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search AI use cases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border shadow-sm"
          />
        </div>
        <select
          className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm"
          value={selectedFunction}
          onChange={(e) => setSelectedFunction(e.target.value)}
        >
          {functions.map((func) => (
            <option key={func} value={func}>{func}</option>
          ))}
        </select>
      </div>

      {/* Pattern Chips */}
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

      {/* Maturity Legend */}
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-border bg-card p-4 shadow-sm">
        <span className="text-xs font-semibold text-muted-foreground">Maturity:</span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={maturityColors.Proven}>Proven</Badge>
            <span className="text-xs text-muted-foreground">At scale, measurable ROI</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={maturityColors.Scaling}>Scaling</Badge>
            <span className="text-xs text-muted-foreground">Expanding deployment</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={maturityColors.Experimental}>Experimental</Badge>
            <span className="text-xs text-muted-foreground">Pilot phase</span>
          </div>
        </div>
      </div>

      <p className="mb-4 text-xs text-muted-foreground">
        {filteredCases.length} {filteredCases.length === 1 ? "use case" : "use cases"}
      </p>

      {filteredCases.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCases.map((uc) => {
            const saved = isSaved("ai-use-case", uc.id)
            return (
              <article
                key={uc.id}
                onClick={() => setActiveItem(uc)}
                className="group flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm font-semibold text-foreground">{uc.company}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{uc.function}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn("text-[10px]", maturityColors[uc.maturity])}
                  >
                    {uc.maturity}
                  </Badge>
                </div>

                <div className="mt-4">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    What AI is doing
                  </p>
                  <p className="mt-1 text-sm text-foreground leading-relaxed">{uc.aiDoing}</p>
                </div>

                <div className="mt-3.5 rounded-md bg-accent/5 px-3.5 py-3 border border-accent/30">
                  <div className="flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5 text-accent" />
                    <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                      Value Proposition
                    </p>
                  </div>
                  <p className="mt-1.5 text-sm text-foreground font-medium leading-relaxed">{uc.valueProposition}</p>
                </div>

                <div className="mt-3.5 rounded-md bg-secondary/60 px-3.5 py-3 border-l-2 border-foreground/60">
                  <p className="text-[10px] uppercase tracking-wider text-foreground/70 font-semibold">Outcome</p>
                  <p className="mt-1 text-sm text-foreground font-semibold leading-relaxed">{uc.outcome}</p>
                </div>

                <div className="mt-3.5 rounded-md bg-primary/5 px-3.5 py-3 border border-primary/30 shadow-sm">
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-primary" />
                    <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">
                      Sustainable Competitive Advantage
                    </p>
                  </div>
                  <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">{uc.sca}</p>
                </div>

                <div className="mt-3.5 flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground/80">
                    {uc.pattern}
                  </span>
                </div>

                <div className="mt-3.5 flex-1 pt-3 border-t border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Why it matters
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{uc.whyItMatters}</p>
                </div>

                <div className="mt-4 flex items-center justify-end border-t border-border pt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggle("ai-use-case", uc.id)
                    }}
                    aria-label={saved ? "Remove from saved" : "Save"}
                    className={cn(
                      "h-7 w-7 p-0",
                      saved ? "text-accent" : "text-muted-foreground hover:text-accent",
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
      <p className="text-sm font-medium text-foreground">No use cases match</p>
      <p className="mt-1 text-xs text-muted-foreground">Try a different pattern, function, or search term.</p>
    </div>
  )
}

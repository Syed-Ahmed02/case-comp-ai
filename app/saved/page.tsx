"use client"

import { useMemo, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Bookmark,
  Search,
  Building2,
  Layers,
  Sparkles,
  Radio,
  User,
  Trash2,
  BarChart2,
  Wrench,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { useSaved } from "@/hooks/use-saved"
import { findItem } from "@/lib/data"
import { DetailModal } from "@/components/detail-modal"
import type { AnyItem, ItemKind } from "@/lib/types"

const tabs: { label: string; kind: ItemKind | "all" }[] = [
  { label: "All", kind: "all" },
  { label: "Strategy Cases", kind: "strategy-case" },
  { label: "AI Use Cases", kind: "ai-use-case" },
  { label: "Signals", kind: "signal" },
  { label: "Future Signals", kind: "future-signal" },
  { label: "Playbooks", kind: "playbook" },
  { label: "Stats", kind: "stat" },
  { label: "Solutions", kind: "solution" },
]

const kindIcon: Record<ItemKind, typeof Building2> = {
  "strategy-case": Building2,
  "ai-use-case": Sparkles,
  signal: Radio,
  "future-signal": User,
  playbook: Layers,
  stat: BarChart2,
  solution: Wrench,
}

const kindLabel: Record<ItemKind, string> = {
  "strategy-case": "Strategy Case",
  "ai-use-case": "AI Use Case",
  signal: "Signal",
  "future-signal": "Future Signal",
  playbook: "Playbook",
  stat: "Stat",
  solution: "Solution",
}

const kindColors: Record<ItemKind, string> = {
  "strategy-case": "text-primary",
  "ai-use-case": "text-accent",
  signal: "text-chart-3",
  "future-signal": "text-chart-4",
  playbook: "text-foreground",
  stat: "text-primary",
  solution: "text-chart-4",
}

export default function SavedPage() {
  const { items, remove, clear } = useSaved()
  const [activeTab, setActiveTab] = useState<ItemKind | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeItem, setActiveItem] = useState<AnyItem | null>(null)

  // Resolve refs to full items, keeping insertion order (newest first)
  const hydrated = useMemo(() => {
    return [...items]
      .sort((a, b) => b.savedAt - a.savedAt)
      .map((ref) => {
        const full = findItem(ref.kind, ref.id)
        return full ? { ref, item: full } : null
      })
      .filter((x): x is { ref: (typeof items)[number]; item: AnyItem } => !!x)
  }, [items])

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return hydrated.filter(({ item }) => {
      if (activeTab !== "all" && item.kind !== activeTab) return false
      if (!q) return true
      const hay = [item.title, "company" in item ? item.company : "", "pattern" in item ? item.pattern : ""]
        .join(" ")
        .toLowerCase()
      return hay.includes(q)
    })
  }, [hydrated, activeTab, searchQuery])

  const counts = useMemo(() => {
    const c: Record<ItemKind | "all", number> = {
      all: hydrated.length,
      "strategy-case": 0,
      "ai-use-case": 0,
      signal: 0,
      "future-signal": 0,
      playbook: 0,
      stat: 0,
      solution: 0,
    }
    for (const { item } of hydrated) c[item.kind]++
    return c
  }, [hydrated])

  return (
    <DashboardLayout>
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Saved</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your shortlist — cases, patterns, and insights worth coming back to
          </p>
        </div>
        {hydrated.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (confirm("Remove all saved items?")) clear()
            }}
            className="gap-2 text-muted-foreground"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear all
          </Button>
        )}
      </div>

      {hydrated.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Quick stat */}
          <div className="mb-6 rounded-lg border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Bookmark className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{hydrated.length}</p>
                <p className="text-xs text-muted-foreground">Total Saved</p>
              </div>
            </div>
          </div>

          {/* Search + Tabs */}
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search saved items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card border-border shadow-sm"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.kind}
                  onClick={() => setActiveTab(tab.kind)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors border",
                    activeTab === tab.kind
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/50",
                  )}
                >
                  {tab.label}
                  <span className="ml-1.5 opacity-70">{counts[tab.kind]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Items list */}
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-12 text-center">
              <p className="text-sm font-medium text-foreground">No matches in this tab</p>
              <p className="mt-1 text-xs text-muted-foreground">Try a different tab or search term.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(({ item, ref }) => {
                const Icon = kindIcon[item.kind]
                const pattern = "pattern" in item ? item.pattern : null
                const company = "company" in item ? item.company : null
                const description = getDescription(item)
                return (
                  <article
                    key={`${item.kind}:${item.id}`}
                    onClick={() => setActiveItem(item)}
                    className="group rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:border-accent/50 hover:shadow-md cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary",
                            kindColors[item.kind],
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                              {kindLabel[item.kind]}
                            </span>
                            {company && (
                              <>
                                <span className="text-border">•</span>
                                <span className="text-xs text-muted-foreground">{company}</span>
                              </>
                            )}
                          </div>
                          <h3 className="mt-1 text-sm font-medium text-foreground">{item.title}</h3>
                          {description && (
                            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{description}</p>
                          )}
                          <div className="mt-2 flex items-center gap-2 flex-wrap">
                            {pattern && (
                              <Badge
                                variant="outline"
                                className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                              >
                                {pattern}
                              </Badge>
                            )}
                            <span className="text-[10px] text-muted-foreground">
                              {relativeTime(ref.savedAt)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          remove(item.kind, item.id)
                        }}
                        aria-label="Remove from saved"
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </>
      )}

      <DetailModal
        item={activeItem}
        open={!!activeItem}
        onOpenChange={(open) => !open && setActiveItem(null)}
      />
    </DashboardLayout>
  )
}

function getDescription(item: AnyItem): string | null {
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
      return item.statLine
    case "solution":
      return item.description
  }
}

function relativeTime(ts: number): string {
  const diff = Date.now() - ts
  const sec = Math.round(diff / 1000)
  if (sec < 60) return "Just now"
  const min = Math.round(sec / 60)
  if (min < 60) return `${min}m ago`
  const hr = Math.round(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.round(hr / 24)
  if (day < 7) return `${day}d ago`
  const wk = Math.round(day / 7)
  if (wk < 4) return `${wk}w ago`
  const mo = Math.round(day / 30)
  return `${mo}mo ago`
}

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-20 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
        <Bookmark className="h-5 w-5 text-muted-foreground" />
      </div>
      <p className="mt-4 text-sm font-medium text-foreground">Nothing saved yet</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Tap the bookmark on any case, signal, or prediction to pin it here.
      </p>
    </div>
  )
}

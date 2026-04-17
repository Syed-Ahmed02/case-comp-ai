"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Settings, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { categoryLabels } from "@/lib/aggregator/topics"
import type { Topic, TopicCategory } from "@/lib/types"

const CATEGORIES: TopicCategory[] = [
  "consulting",
  "strategy",
  "gtm",
  "loyalty-retention",
  "marketing",
  "innovation",
  "ai",
  "industry",
  "other",
]

export default function TopicsPage() {
  const [topics, setTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    name: "",
    query: "",
    category: "strategy" as TopicCategory,
    freshnessDays: 14,
  })

  async function load() {
    setLoading(true)
    try {
      const res = await fetch("/api/topics")
      if (!res.ok) throw new Error(`Failed (${res.status})`)
      const j = (await res.json()) as { topics: Topic[] }
      setTopics(j.topics)
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function addTopic(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch("/api/topics/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({ error: "Failed" }))
        throw new Error(j.error ?? `Failed (${res.status})`)
      }
      setForm({ name: "", query: "", category: "strategy", freshnessDays: 14 })
      await load()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  async function removeTopic(id: string) {
    if (!confirm("Delete this topic?")) return
    try {
      const res = await fetch(`/api/topics/${id}`, { method: "DELETE" })
      if (!res.ok) {
        const j = await res.json().catch(() => ({ error: "Failed" }))
        throw new Error(j.error ?? `Failed (${res.status})`)
      }
      await load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  async function toggleEnabled(t: Topic) {
    try {
      const res = await fetch(`/api/topics/${t.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: !t.enabled }),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({ error: "Failed" }))
        throw new Error(j.error ?? `Failed (${res.status})`)
      }
      await load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Settings className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Topics
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Control what the aggregator watches.
            </p>
          </div>
        </div>

        <form
          onSubmit={addTopic}
          className="mb-8 rounded-lg border border-border bg-card p-5 shadow-sm"
        >
          <h2 className="mb-3 text-sm font-semibold text-foreground">
            Add topic
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs">
              <span className="mb-1 block text-muted-foreground">Name</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs">
              <span className="mb-1 block text-muted-foreground">Category</span>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as TopicCategory })
                }
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {categoryLabels[c]}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs sm:col-span-2">
              <span className="mb-1 block text-muted-foreground">
                Search query
              </span>
              <input
                required
                value={form.query}
                onChange={(e) => setForm({ ...form, query: e.target.value })}
                placeholder="e.g. customer loyalty program retention case study"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs">
              <span className="mb-1 block text-muted-foreground">
                Freshness (days)
              </span>
              <input
                type="number"
                min={1}
                max={365}
                value={form.freshnessDays}
                onChange={(e) =>
                  setForm({ ...form, freshnessDays: Number(e.target.value) })
                }
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
            </label>
          </div>
          <div className="mt-4 flex items-center justify-end">
            <Button
              type="submit"
              size="sm"
              disabled={submitting}
              className="gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              {submitting ? "Adding…" : "Add topic"}
            </Button>
          </div>
        </form>

        {error && (
          <div className="mb-4 rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-xs text-destructive">
            {error}
          </div>
        )}

        <div className="rounded-lg border border-border bg-card shadow-sm">
          <div className="border-b border-border px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Tracked topics
          </div>
          {loading ? (
            <p className="px-5 py-6 text-xs text-muted-foreground">Loading…</p>
          ) : topics.length === 0 ? (
            <p className="px-5 py-6 text-xs text-muted-foreground">
              No topics yet.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {topics.map((t) => (
                <li
                  key={t.id}
                  className="flex items-start justify-between gap-4 px-5 py-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-medium text-foreground">
                        {t.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                      >
                        {categoryLabels[t.category]}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px]",
                          t.enabled
                            ? "bg-primary/10 text-primary border-primary/30"
                            : "bg-secondary text-muted-foreground border-border",
                        )}
                      >
                        {t.enabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {t.query}
                    </p>
                    {t.freshnessDays && (
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Freshness: last {t.freshnessDays}d
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                      onClick={() => toggleEnabled(t)}
                    >
                      {t.enabled ? "Disable" : "Enable"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                      onClick={() => removeTopic(t.id)}
                      aria-label="Delete topic"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

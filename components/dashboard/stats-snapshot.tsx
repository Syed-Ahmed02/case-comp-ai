"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { BarChart2, Copy, Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { stats } from "@/lib/data"

function dailySeed(): number {
  const s = new Date().toDateString()
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

export function StatsSnapshot() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const dailyStats = useMemo(() => {
    const seed = dailySeed()
    const shuffled = [...stats]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = (seed + i * 2654435761) % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled.slice(0, 4)
  }, [])

  function handleCopy(id: string, statLine: string, source: string) {
    navigator.clipboard.writeText(`${statLine} — ${source}`).catch(() => {})
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
            <BarChart2 className="h-3.5 w-3.5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Stats Arsenal</h3>
            <p className="text-[11px] text-muted-foreground">Refreshed daily</p>
          </div>
        </div>
        <Link
          href="/stats"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="divide-y divide-border">
        {dailyStats.map((s) => (
          <div key={s.id} className="px-5 py-4 group">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {s.category}
                  </span>
                  <span className="text-[10px] text-muted-foreground truncate">{s.source}</span>
                </div>
                <p className="text-sm font-semibold text-foreground leading-snug">{s.statLine}</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {s.competitionUse}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopy(s.id, s.statLine, s.source)}
                className="h-7 w-7 p-0 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
              >
                {copiedId === s.id ? (
                  <Check className="h-3.5 w-3.5 text-green-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Zap, Bookmark, BookmarkCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DetailModal } from "@/components/detail-modal"
import { useSaved } from "@/hooks/use-saved"
import { signals } from "@/lib/data/signals"
import type { AnyItem } from "@/lib/types"
import { cn } from "@/lib/utils"

export function DailyBrief() {
  const [activeItem, setActiveItem] = useState<AnyItem | null>(null)
  const { isSaved, toggle, ready } = useSaved()

  // Show the first 4 signals (ordered as curated in the data file)
  const briefItems = signals.slice(0, 4)

  return (
    <>
      <section className="rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Zap className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Latest Signals</h2>
              <p className="text-xs text-muted-foreground">Recent moves worth watching</p>
            </div>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Link href="/signals">
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-border">
          {briefItems.map((item) => {
            const saved = ready && isSaved(item)
            return (
              <article
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-secondary/50 cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
                    <Badge
                      variant="outline"
                      className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                    >
                      {item.pattern}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    <span className="text-foreground font-medium">Why it matters:</span>{" "}
                    {item.whyItMatters}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(item)
                  }}
                  aria-label={saved ? "Remove bookmark" : "Save signal"}
                  className={cn(
                    "h-7 w-7 p-0 shrink-0 transition-opacity",
                    saved
                      ? "text-accent opacity-100"
                      : "text-muted-foreground hover:text-accent opacity-0 group-hover:opacity-100",
                  )}
                >
                  {saved ? (
                    <BookmarkCheck className="h-4 w-4" />
                  ) : (
                    <Bookmark className="h-4 w-4" />
                  )}
                </Button>
              </article>
            )
          })}
        </div>
      </section>

      <DetailModal
        item={activeItem}
        open={activeItem !== null}
        onOpenChange={(open) => !open && setActiveItem(null)}
      />
    </>
  )
}

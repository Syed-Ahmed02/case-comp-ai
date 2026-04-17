"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Bookmark, BookmarkCheck, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DetailModal } from "@/components/detail-modal"
import { useSaved } from "@/hooks/use-saved"
import { futureSignals } from "@/lib/data/future-signals"
import type { AnyItem } from "@/lib/types"
import { cn } from "@/lib/utils"

export function FutureSignalsSnapshot() {
  const [activeItem, setActiveItem] = useState<AnyItem | null>(null)
  const { isSaved, toggle, ready } = useSaved()

  const featured = futureSignals.slice(0, 4)

  return (
    <>
      <section className="rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <TrendingUp className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Future Signals</h2>
              <p className="text-xs text-muted-foreground">Where things are heading next</p>
            </div>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Link href="/thought-leaders">
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-border">
          {featured.map((item) => {
            const saved = ready && isSaved(item)
            return (
              <article
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group flex items-start justify-between gap-3 px-5 py-4 transition-colors hover:bg-secondary/50 cursor-pointer"
              >
                <div className="flex-1 min-w-0 space-y-2">
                  <h3 className="text-sm font-semibold text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground shrink-0 w-16 pt-0.5">
                        Changing
                      </span>
                      <p className="text-xs text-foreground/80 leading-relaxed">{item.changing}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-accent shrink-0 w-16 pt-0.5">
                        Matters
                      </span>
                      <p className="text-xs text-foreground/80 leading-relaxed">{item.whyItMatters}</p>
                    </div>
                  </div>
                  {item.attribution && (
                    <p className="text-[11px] text-muted-foreground pt-1">
                      — {item.attribution}
                      {item.attributionRole ? `, ${item.attributionRole}` : ""}
                    </p>
                  )}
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

"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Bookmark, BookmarkCheck, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DetailModal } from "@/components/detail-modal"
import { useSaved } from "@/hooks/use-saved"
import { strategyCases } from "@/lib/data/strategy-cases"
import type { AnyItem } from "@/lib/types"
import { cn } from "@/lib/utils"

export function StrategyShowcase() {
  const [activeItem, setActiveItem] = useState<AnyItem | null>(null)
  const { isSaved, toggle, ready } = useSaved()

  const featured = strategyCases.slice(0, 3)

  return (
    <>
      <section className="rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Building2 className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Featured Cases</h2>
              <p className="text-xs text-muted-foreground">Moves worth studying</p>
            </div>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Link href="/strategy-cases">
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-border">
          {featured.map((caseItem) => {
            const saved = ready && isSaved(caseItem)
            return (
              <article
                key={caseItem.id}
                onClick={() => setActiveItem(caseItem)}
                className="group flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-secondary/50 cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-medium text-foreground">{caseItem.company}</h3>
                    <Badge
                      variant="outline"
                      className="bg-accent/10 text-accent border-accent/30 text-[10px]"
                    >
                      {caseItem.pattern}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {caseItem.strategicMove}
                  </p>
                  <p className="mt-1 text-xs text-accent">{caseItem.outcome}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(caseItem)
                  }}
                  aria-label={saved ? "Remove bookmark" : "Save case"}
                  className={cn(
                    "h-7 w-7 p-0 shrink-0",
                    saved ? "text-primary" : "text-muted-foreground hover:text-primary",
                  )}
                >
                  {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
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

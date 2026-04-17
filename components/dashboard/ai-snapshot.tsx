"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Bookmark, BookmarkCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DetailModal } from "@/components/detail-modal"
import { useSaved } from "@/hooks/use-saved"
import { aiUseCases } from "@/lib/data/ai-use-cases"
import type { AnyItem } from "@/lib/types"
import { cn } from "@/lib/utils"

const maturityColors = {
  Proven: "bg-chart-3/15 text-chart-3 border-chart-3/30",
  Scaling: "bg-accent/15 text-accent border-accent/30",
  Experimental: "bg-secondary text-muted-foreground border-border",
}

export function AISnapshot() {
  const [activeItem, setActiveItem] = useState<AnyItem | null>(null)
  const { isSaved, toggle, ready } = useSaved()

  const featured = aiUseCases.slice(0, 3)

  return (
    <>
      <section className="rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">AI Use Cases</h2>
              <p className="text-xs text-muted-foreground">How real companies are using AI today</p>
            </div>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Link href="/ai-use-cases">
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-border">
          {featured.map((useCase) => {
            const saved = ready && isSaved(useCase)
            return (
              <article
                key={useCase.id}
                onClick={() => setActiveItem(useCase)}
                className="group flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-secondary/50 cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-medium text-foreground">{useCase.company}</h3>
                    <span className="text-xs text-muted-foreground">• {useCase.function}</span>
                    <Badge
                      variant="outline"
                      className={cn("text-[10px]", maturityColors[useCase.maturity])}
                    >
                      {useCase.maturity}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {useCase.aiDoing}
                  </p>
                  <p className="mt-1 text-xs text-accent">{useCase.outcome}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(useCase)
                  }}
                  aria-label={saved ? "Remove bookmark" : "Save use case"}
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

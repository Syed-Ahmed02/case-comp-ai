"use client"

import { ArrowRight, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const patterns = [
  {
    id: 1,
    name: "Subscription Bundling",
    frequency: "High",
    trending: true,
    examples: 12,
  },
  {
    id: 2,
    name: "Ecosystem Lock-In",
    frequency: "High",
    trending: true,
    examples: 15,
  },
  {
    id: 3,
    name: "Vertical Integration",
    frequency: "Medium",
    trending: false,
    examples: 8,
  },
  {
    id: 4,
    name: "Premiumization",
    frequency: "High",
    trending: true,
    examples: 11,
  },
  {
    id: 5,
    name: "Geographic Expansion",
    frequency: "Medium",
    trending: false,
    examples: 9,
  },
  {
    id: 6,
    name: "Ad-Supported Monetization",
    frequency: "High",
    trending: true,
    examples: 7,
  },
  {
    id: 7,
    name: "Membership-Led Retention",
    frequency: "High",
    trending: false,
    examples: 10,
  },
  {
    id: 8,
    name: "AI Workflow Automation",
    frequency: "Medium",
    trending: true,
    examples: 6,
  },
]

const frequencyColors = {
  High: "bg-accent/10 text-accent border-accent/30",
  Medium: "bg-primary/10 text-primary border-primary/20",
  Low: "bg-secondary text-muted-foreground border-border",
}

export function PatternRadar() {
  return (
    <section className="rounded-lg border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Layers className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Strategic Patterns</h2>
            <p className="text-xs text-muted-foreground">Recurring moves that show up across industries</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          All patterns
          <ArrowRight className="h-3 w-3" />
        </Button>
      </div>
      <div className="grid grid-cols-4 gap-3 p-4">
        {patterns.map((pattern) => (
          <article
            key={pattern.id}
            className="group rounded-lg border border-border bg-secondary/40 p-3 transition-all hover:border-accent/40 hover:bg-secondary cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2">
              <Badge
                variant="outline"
                className={cn(
                  "text-[10px] font-medium",
                  frequencyColors[pattern.frequency as keyof typeof frequencyColors]
                )}
              >
                {pattern.frequency}
              </Badge>
              {pattern.trending && (
                <span className="text-[10px] text-accent font-medium">Trending</span>
              )}
            </div>
            <h3 className="mt-2 text-xs font-medium text-foreground leading-tight">{pattern.name}</h3>
            <p className="mt-1 text-[10px] text-muted-foreground">{pattern.examples} cases</p>
          </article>
        ))}
      </div>
    </section>
  )
}

"use client"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bookmark, Building2, Shield, Globe, Target, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"
import type { AnyItem } from "@/lib/types"
import { useSaved } from "@/hooks/use-saved"

const maturityColors = {
  Proven: "bg-chart-3/15 text-chart-3 border-chart-3/30",
  Scaling: "bg-accent/15 text-accent border-accent/30",
  Experimental: "bg-secondary text-muted-foreground border-border",
} as const

const timeframeColors: Record<string, string> = {
  "Happening now": "bg-destructive/10 text-destructive border-destructive/20",
  "1-3 years": "bg-accent/15 text-accent border-accent/30",
  "3-5 years": "bg-primary/10 text-primary border-primary/20",
  "3-7 years": "bg-primary/10 text-primary border-primary/20",
  "5-10 years": "bg-chart-3/15 text-chart-3 border-chart-3/30",
}

interface Props {
  item: AnyItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DetailModal({ item, open, onOpenChange }: Props) {
  const { isSaved, toggle } = useSaved()

  if (!item) return null
  const saved = isSaved(item.kind, item.id)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        <Header item={item} saved={saved} onToggle={() => toggle(item.kind, item.id)} />
        <div className="px-6 pb-6">
          <Body item={item} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Header({
  item,
  saved,
  onToggle,
}: {
  item: AnyItem
  saved: boolean
  onToggle: () => void
}) {
  const label = kindLabel(item.kind)
  const subtitle = getSubtitle(item)

  return (
    <div className="border-b border-border px-6 pt-6 pb-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="bg-secondary text-muted-foreground border-border text-[10px]">
              {label}
            </Badge>
            {subtitle && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Building2 className="h-3 w-3" />
                <span>{subtitle}</span>
              </div>
            )}
          </div>
          <DialogTitle className="mt-2 text-xl font-semibold text-foreground leading-snug text-balance">
            {item.title}
          </DialogTitle>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={cn(
            "h-8 w-8 p-0 shrink-0",
            saved ? "text-accent" : "text-muted-foreground hover:text-accent",
          )}
          aria-label={saved ? "Remove from saved" : "Save"}
        >
          <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
        </Button>
      </div>
    </div>
  )
}

function Body({ item }: { item: AnyItem }) {
  switch (item.kind) {
    case "strategy-case":
      return (
        <div className="mt-5 space-y-4">
          <Section label="Problem">{item.problem}</Section>
          <Section label="Strategic Move">{item.strategicMove}</Section>
          <ValueProp>{item.valueProposition}</ValueProp>
          <Highlight label="Outcome">{item.outcome}</Highlight>
          <SCA>{item.sca}</SCA>
          <PatternRow pattern={item.pattern} industry={item.industry} tags={item.tags} />
          <Takeaway>{item.takeaway}</Takeaway>
        </div>
      )
    case "ai-use-case":
      return (
        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Function
            </span>
            <span className="text-xs text-foreground">{item.function}</span>
            <Badge
              variant="outline"
              className={cn("text-[10px] ml-auto", maturityColors[item.maturity])}
            >
              {item.maturity}
            </Badge>
          </div>
          <Section label="What AI is doing">{item.aiDoing}</Section>
          <ValueProp>{item.valueProposition}</ValueProp>
          <Highlight label="Outcome">{item.outcome}</Highlight>
          <SCA>{item.sca}</SCA>
          <PatternRow pattern={item.pattern} tags={item.tags} />
          <Footer label="Why it matters">{item.whyItMatters}</Footer>
        </div>
      )
    case "signal":
      return (
        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-2 flex-wrap text-xs text-muted-foreground">
            <span>{item.source}</span>
            <span className="text-border">•</span>
            <div className="flex items-center gap-1">
              <Globe className="h-3 w-3" />
              <span>{item.region}</span>
            </div>
            <span className="text-border">•</span>
            <span>{item.industry}</span>
          </div>
          <Section label="What happened">{item.what}</Section>
          <Highlight label="Why it matters">{item.whyItMatters}</Highlight>
          <PatternRow pattern={item.pattern} tags={item.tags} />
        </div>
      )
    case "future-signal":
      return (
        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge
              variant="outline"
              className={cn(
                "text-[10px]",
                timeframeColors[item.timeframe] ?? "bg-secondary text-muted-foreground border-border",
              )}
            >
              {item.timeframe}
            </Badge>
            <span className="text-xs text-muted-foreground">{item.domain}</span>
          </div>
          <Section label="What's changing">{item.changing}</Section>
          <Highlight label="Why it matters">{item.whyItMatters}</Highlight>
          {item.attribution && (
            <div className="pt-3 border-t border-border">
              <p className="text-xs text-foreground font-medium">{item.attribution}</p>
              {item.attributionRole && (
                <p className="text-[11px] text-muted-foreground">{item.attributionRole}</p>
              )}
            </div>
          )}
        </div>
      )
    case "playbook":
      return (
        <div className="mt-5 space-y-4">
          <p className="text-sm text-foreground/90 leading-relaxed">{item.description}</p>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="outline" className="bg-accent/15 text-accent border-accent/30 text-[10px]">
              Power: {item.power}
            </Badge>
            <span className="text-xs text-muted-foreground">{item.difficulty} to execute</span>
            <span className="text-xs text-muted-foreground">Versatility: {item.versatility}</span>
          </div>
          <Section label="When to use">{item.whenToUse}</Section>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Real-world examples
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.examples.map((example) => (
                <span
                  key={example}
                  className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs text-foreground/80"
                >
                  <Building2 className="h-3 w-3 text-muted-foreground" />
                  {example}
                </span>
              ))}
            </div>
          </div>
          <PatternRow pattern={item.pattern} tags={item.tags} />
        </div>
      )
  }
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
        {label}
      </p>
      <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">{children}</p>
    </div>
  )
}

function Highlight({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md bg-secondary/60 px-3.5 py-3 border-l-2 border-accent">
      <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">{label}</p>
      <p className="mt-1.5 text-sm text-foreground font-medium leading-relaxed">{children}</p>
    </div>
  )
}

function SCA({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md bg-primary/5 px-3.5 py-3 border border-primary/30 shadow-sm">
      <div className="flex items-center gap-1.5">
        <Shield className="h-3.5 w-3.5 text-primary" />
        <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">
          Sustainable Competitive Advantage
        </p>
      </div>
      <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">{children}</p>
    </div>
  )
}

function ValueProp({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md bg-accent/5 px-3.5 py-3 border border-accent/30">
      <div className="flex items-center gap-1.5">
        <Target className="h-3.5 w-3.5 text-accent" />
        <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
          Value Proposition
        </p>
      </div>
      <p className="mt-1.5 text-sm text-foreground font-medium leading-relaxed">{children}</p>
    </div>
  )
}

function Takeaway({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md bg-accent/10 px-3.5 py-3 border-l-2 border-accent mt-2">
      <div className="flex items-start gap-2">
        <Lightbulb className="h-4 w-4 text-accent shrink-0 mt-0.5" />
        <div>
          <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
            What this teaches
          </p>
          <p className="mt-0.5 text-sm text-foreground leading-snug font-medium">{children}</p>
        </div>
      </div>
    </div>
  )
}

function PatternRow({
  pattern,
  industry,
  tags,
}: {
  pattern: string
  industry?: string
  tags?: string[]
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
        Pattern
      </span>
      <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-medium text-accent">
        {pattern}
      </span>
      {industry && (
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] text-muted-foreground">
          {industry}
        </span>
      )}
      {tags?.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-secondary/60 px-2 py-0.5 text-[10px] text-muted-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function Footer({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="pt-3 border-t border-border">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
        {label}
      </p>
      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{children}</p>
    </div>
  )
}

function kindLabel(kind: AnyItem["kind"]): string {
  switch (kind) {
    case "strategy-case":
      return "Strategy Case"
    case "ai-use-case":
      return "AI Use Case"
    case "signal":
      return "Signal"
    case "future-signal":
      return "Future Signal"
    case "playbook":
      return "Playbook"
  }
}

function getSubtitle(item: AnyItem): string | null {
  if ("company" in item) return item.company
  return null
}

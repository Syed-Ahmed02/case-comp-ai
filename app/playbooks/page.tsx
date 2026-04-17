"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Bookmark, ArrowRight, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

const playbooks = [
  {
    id: 1,
    name: "Subscription Bundling",
    description: "Combining multiple services or products into a single subscription to increase perceived value and reduce churn",
    whenToUse: "When customers use multiple related products, when churn is high, when there is price pressure on individual offerings",
    examples: ["Amazon Prime", "Apple One", "Microsoft 365", "Disney Bundle"],
    difficulty: "Medium",
    power: "High",
    versatility: "High",
    tags: ["Pricing", "Retention", "Growth"],
  },
  {
    id: 2,
    name: "Ecosystem Lock-In",
    description: "Building interconnected products and services that increase switching costs through data, habits, and integration depth",
    whenToUse: "When you have multiple product lines, when competitors offer point solutions, when customer data can create compounding value",
    examples: ["Apple ecosystem", "Google Workspace", "Salesforce platform", "Adobe Creative Cloud"],
    difficulty: "Hard",
    power: "Very High",
    versatility: "Medium",
    tags: ["Platform Strategy", "Retention", "Moat"],
  },
  {
    id: 3,
    name: "Freemium to Paid Conversion",
    description: "Offering a free tier to drive top-of-funnel acquisition while converting power users to paid plans over time",
    whenToUse: "When marginal cost of free users is low, when product value increases with usage, when there are clear upgrade triggers",
    examples: ["Spotify", "Dropbox", "Slack", "Zoom", "Canva"],
    difficulty: "Medium",
    power: "High",
    versatility: "High",
    tags: ["Pricing", "Growth", "Acquisition"],
  },
  {
    id: 4,
    name: "Membership-Led Retention",
    description: "Creating a membership program that provides exclusive access, benefits, or pricing to drive loyalty and recurring revenue",
    whenToUse: "When customer lifetime value is high, when there are exclusive benefits to offer, when price competition is intense",
    examples: ["Costco", "Amazon Prime", "Starbucks Rewards", "Nike Membership"],
    difficulty: "Medium",
    power: "High",
    versatility: "High",
    tags: ["Loyalty", "Retention", "Pricing"],
  },
  {
    id: 5,
    name: "Geographic Beachhead Expansion",
    description: "Establishing dominance in a single market before expanding, using local success to fund and de-risk new market entry",
    whenToUse: "When entering new regions, when local adaptation is needed, when resources are limited for multi-market launch",
    examples: ["Uber city-by-city", "Shopify Canada-first", "Grab Southeast Asia", "Mercado Libre Latin America"],
    difficulty: "Hard",
    power: "High",
    versatility: "Medium",
    tags: ["Expansion", "GTM", "Growth"],
  },
  {
    id: 6,
    name: "Vertical Integration for Margin Control",
    description: "Owning more of the value chain to capture margin, control quality, and reduce dependency on external suppliers",
    whenToUse: "When supplier margins are high, when quality control is critical, when supply reliability is a risk",
    examples: ["BYD batteries", "Tesla manufacturing", "Zara production", "Netflix originals"],
    difficulty: "Very Hard",
    power: "Very High",
    versatility: "Low",
    tags: ["Operations", "Cost", "Control"],
  },
  {
    id: 7,
    name: "Marketplace + Fintech Adjacency",
    description: "Building financial services alongside a marketplace to solve payment friction and capture additional revenue",
    whenToUse: "When payment infrastructure is weak, when you have transaction flow, when trust is already established",
    examples: ["Mercado Pago", "Shopify Payments", "Grab Financial", "Amazon Lending"],
    difficulty: "Hard",
    power: "Very High",
    versatility: "Medium",
    tags: ["Platform Strategy", "Fintech", "Expansion"],
  },
  {
    id: 8,
    name: "Ad-Supported Monetization",
    description: "Offering free or reduced-price access funded by advertising to expand addressable market",
    whenToUse: "When there is price-sensitive segment, when you have engaged audience, when ad demand exists in your category",
    examples: ["Netflix ads tier", "Spotify free", "YouTube", "Hulu"],
    difficulty: "Medium",
    power: "Medium",
    versatility: "High",
    tags: ["Pricing", "Growth", "Monetization"],
  },
  {
    id: 9,
    name: "Premiumization",
    description: "Moving upmarket by adding premium features, materials, or services to capture higher willingness-to-pay",
    whenToUse: "When base market is commoditizing, when there is unmet premium demand, when brand can support higher positioning",
    examples: ["Apple premium pricing", "Starbucks Reserve", "Toyota to Lexus", "Delta premium economy"],
    difficulty: "Medium",
    power: "High",
    versatility: "Medium",
    tags: ["Pricing", "Brand", "Margin"],
  },
  {
    id: 10,
    name: "Operational Simplicity as Advantage",
    description: "Designing operations for radical simplicity to achieve cost and speed advantages competitors cannot match",
    whenToUse: "When industry is operationally complex, when speed matters, when cost leadership is the goal",
    examples: ["IKEA flat-pack", "Southwest single aircraft", "In-N-Out limited menu", "Costco SKU discipline"],
    difficulty: "Hard",
    power: "High",
    versatility: "Medium",
    tags: ["Operations", "Cost", "Moat"],
  },
]

const powerColors = {
  "Very High": "bg-chart-3/15 text-chart-3 border-chart-3/30",
  "High": "bg-accent/15 text-accent border-accent/30",
  "Medium": "bg-secondary text-muted-foreground border-border",
  "Low": "bg-secondary/50 text-muted-foreground/70 border-border/50",
}

const difficultyColors = {
  "Very Hard": "text-destructive",
  "Hard": "text-accent",
  "Medium": "text-primary",
  "Easy": "text-muted-foreground",
}

export default function PlaybooksPage() {
  const [savedItems, setSavedItems] = useState<number[]>([])

  const toggleSave = (id: number) => {
    setSavedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Playbooks</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Strategic patterns synthesized from market analysis
        </p>
      </div>

      {/* Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search playbooks..."
            className="pl-10 bg-card border-border shadow-sm"
          />
        </div>
      </div>

      {/* Quick Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {["Pricing", "Platform Strategy", "Operations", "Growth", "Retention", "Expansion"].map((tag) => (
          <button
            key={tag}
            className="rounded-full bg-card border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground hover:border-accent/50"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Playbooks Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {playbooks.map((playbook) => (
          <article
            key={playbook.id}
            className="group flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{playbook.name}</h3>
                <div className="mt-2 flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn("text-[10px]", powerColors[playbook.power as keyof typeof powerColors])}
                  >
                    Power: {playbook.power}
                  </Badge>
                  <span className={cn("text-xs font-medium", difficultyColors[playbook.difficulty as keyof typeof difficultyColors])}>
                    {playbook.difficulty} to execute
                  </span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className={cn(
                  "h-8 w-8 p-0 shrink-0",
                  savedItems.includes(playbook.id) ? "text-primary" : "text-muted-foreground hover:text-primary"
                )}
                onClick={() => toggleSave(playbook.id)}
              >
                <Bookmark className={cn("h-4 w-4", savedItems.includes(playbook.id) && "fill-current")} />
              </Button>
            </div>

            {/* Description */}
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {playbook.description}
            </p>

            {/* When to use */}
            <div className="mt-4">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">When to use</p>
              <p className="mt-1 text-sm text-foreground/80 leading-relaxed">{playbook.whenToUse}</p>
            </div>

            {/* Real-world examples */}
            <div className="mt-4">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Real-world examples</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {playbook.examples.map((example) => (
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

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {playbook.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-end border-t border-border pt-3">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                View full playbook
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </DashboardLayout>
  )
}

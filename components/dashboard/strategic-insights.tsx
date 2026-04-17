import { Lightbulb } from "lucide-react"

const insights = [
  {
    insight: "Your top 20% of customers fund everything else.",
    takeaway: "Retaining one whale beats acquiring ten minnows.",
  },
  {
    insight: "Bundles raise price. Discounts train buyers to wait.",
    takeaway: "Every discount is a promise of future discounts.",
  },
  {
    insight: "Distribution eats product for breakfast.",
    takeaway: "Inferior products with superior reach win most markets. Build the channel first.",
  },
  {
    insight: "Rising CAC is the first crack in the business model.",
    takeaway: "CAC tells you where the business is going. The P&L lags by quarters.",
  },
  {
    insight: "Data compounds. Products don't.",
    takeaway: "Feature leads last months. Data feedback loops create permanent ones.",
  },
  {
    insight: "Complexity is a tax paid in execution speed.",
    takeaway: "Every added feature, market, or segment slows every future decision. Subtract first.",
  },
]

export function StrategicInsights() {
  return (
    <section className="rounded-lg border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <Lightbulb className="h-4 w-4 text-accent" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Strategic Insights</h2>
            <p className="text-xs text-muted-foreground">Short truths worth remembering</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border">
        {insights.slice(0, 3).map((item, i) => (
          <article key={i} className="p-5">
            <p className="text-sm font-semibold text-foreground leading-snug">
              {item.insight}
            </p>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              {item.takeaway}
            </p>
          </article>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-border divide-y md:divide-y-0 md:divide-x divide-border">
        {insights.slice(3, 6).map((item, i) => (
          <article key={i} className="p-5">
            <p className="text-sm font-semibold text-foreground leading-snug">
              {item.insight}
            </p>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              {item.takeaway}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

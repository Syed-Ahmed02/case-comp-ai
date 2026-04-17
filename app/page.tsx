import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DailyBrief } from "@/components/dashboard/daily-brief"
import { PatternRadar } from "@/components/dashboard/pattern-radar"
import { StrategyShowcase } from "@/components/dashboard/strategy-showcase"
import { AISnapshot } from "@/components/dashboard/ai-snapshot"
import { FutureSignalsSnapshot } from "@/components/dashboard/future-signals-snapshot"
import { AskAIBox } from "@/components/dashboard/ask-ai-box"
import { StrategicInsights } from "@/components/dashboard/strategic-insights"
import { LiveFeed } from "@/components/dashboard/live-feed"

export default function HomePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Quick Search */}
        <AskAIBox />

        {/* Live Feed - Fresh aggregated articles */}
        <LiveFeed limit={6} />

        {/* Pattern Radar - Primary Focus */}
        <PatternRadar />

        {/* Strategic Insights - Mental Models */}
        <StrategicInsights />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Feed - 2 columns */}
          <div className="space-y-6 lg:col-span-2">
            {/* Strategy Cases */}
            <StrategyShowcase />

            {/* Signals */}
            <DailyBrief />

            {/* AI Implementations */}
            <AISnapshot />
          </div>

          {/* Future Signals Sidebar */}
          <div className="space-y-6">
            <FutureSignalsSnapshot />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

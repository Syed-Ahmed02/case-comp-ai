import type { Topic, TopicCategory } from "@/lib/types"

// Default topics that seed the aggregator. When Convex is wired up these act
// as the starter set; they also let the product run in local-only mode before
// any data is written to the server.
export const defaultTopics: Array<Omit<Topic, "id" | "createdAt">> = [
  {
    name: "Consulting & Strategy",
    query:
      "management consulting strategy insights McKinsey BCG Bain frameworks",
    category: "consulting",
    description: "New publications, frameworks, and POVs from top consultancies.",
    includeDomains: [
      "mckinsey.com",
      "bcg.com",
      "bain.com",
      "strategy-business.com",
      "hbr.org",
    ],
    freshnessDays: 21,
    enabled: true,
  },
  {
    name: "GTM & Growth",
    query: "go-to-market strategy growth B2B SaaS pricing packaging",
    category: "gtm",
    freshnessDays: 14,
    enabled: true,
  },
  {
    name: "Loyalty & Retention",
    query:
      "customer loyalty program retention churn lifetime value case study",
    category: "loyalty-retention",
    freshnessDays: 21,
    enabled: true,
  },
  {
    name: "Marketing Campaigns",
    query: "breakthrough marketing campaign brand case study 2025 2026",
    category: "marketing",
    freshnessDays: 14,
    enabled: true,
  },
  {
    name: "Industry Innovation",
    query: "industry innovation disruption new business model",
    category: "innovation",
    freshnessDays: 14,
    enabled: true,
  },
  {
    name: "AI in Business",
    query: "enterprise AI use case deployment ROI case study",
    category: "ai",
    freshnessDays: 10,
    enabled: true,
  },
]

export const categoryLabels: Record<TopicCategory, string> = {
  consulting: "Consulting",
  strategy: "Strategy",
  gtm: "GTM",
  "loyalty-retention": "Loyalty & Retention",
  marketing: "Marketing",
  innovation: "Innovation",
  ai: "AI",
  industry: "Industry",
  other: "Other",
}

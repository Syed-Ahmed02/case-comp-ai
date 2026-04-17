import type { Playbook } from "@/lib/types"

export const playbooks: Playbook[] = [
  {
    kind: "playbook",
    id: "subscription-bundling",
    title: "Subscription Bundling",
    description:
      "Combine multiple services into a single subscription to lift perceived value and cut churn.",
    whenToUse:
      "When customers use adjacent products, churn is high, or individual prices are under pressure.",
    examples: ["Amazon Prime", "Apple One", "Microsoft 365", "Disney Bundle"],
    pattern: "Subscription Bundling",
    difficulty: "Medium",
    power: "High",
    versatility: "High",
    tags: ["Pricing", "Retention", "Loyalty"],
  },
  {
    kind: "playbook",
    id: "ecosystem-lock-in",
    title: "Ecosystem Lock-In",
    description:
      "Build interconnected products that raise switching costs through data, habits, and integration depth.",
    whenToUse:
      "When you have multiple product lines, rivals offer point solutions, or customer data can compound.",
    examples: ["Apple ecosystem", "Google Workspace", "Salesforce platform", "Adobe Creative Cloud"],
    pattern: "Ecosystem Lock-In",
    difficulty: "Hard",
    power: "Very High",
    versatility: "Medium",
    tags: ["Platform", "Retention", "Loyalty"],
  },
  {
    kind: "playbook",
    id: "freemium-conversion",
    title: "Freemium to Paid Conversion",
    description:
      "Use a free tier to fund top-of-funnel acquisition, then convert power users to paid.",
    whenToUse:
      "When marginal cost of free users is low, product value grows with usage, and upgrade triggers are clear.",
    examples: ["Spotify", "Dropbox", "Slack", "Zoom", "Canva"],
    pattern: "Freemium Conversion",
    difficulty: "Medium",
    power: "High",
    versatility: "High",
    tags: ["Pricing", "GTM", "Growth"],
  },
  {
    kind: "playbook",
    id: "membership-retention",
    title: "Membership-Led Retention",
    description:
      "Gate access behind a fee to drive recurring revenue and behavioral loyalty.",
    whenToUse:
      "When customer LTV is high, you have exclusive benefits to offer, or price competition is intense.",
    examples: ["Costco", "Amazon Prime", "Starbucks Rewards", "Nike Membership"],
    pattern: "Membership-Led Retention",
    difficulty: "Medium",
    power: "High",
    versatility: "High",
    tags: ["Loyalty", "Retention", "Pricing"],
  },
  {
    kind: "playbook",
    id: "geo-beachhead",
    title: "Geographic Beachhead",
    description:
      "Dominate one market before expanding. Use local success to fund and de-risk new entry.",
    whenToUse:
      "When entering new regions, local adaptation matters, or resources are limited for multi-market launch.",
    examples: ["Uber city-by-city", "Shopify Canada-first", "Grab Southeast Asia", "Mercado Libre LatAm"],
    pattern: "Geographic Expansion",
    difficulty: "Hard",
    power: "High",
    versatility: "Medium",
    tags: ["Expansion", "GTM", "Growth"],
  },
  {
    kind: "playbook",
    id: "vertical-integration",
    title: "Vertical Integration",
    description:
      "Own more of the value chain to capture margin, control quality, and cut supplier risk.",
    whenToUse:
      "When supplier margins are fat, quality control is critical, or supply reliability is a risk.",
    examples: ["BYD batteries", "Tesla manufacturing", "Zara production", "Netflix originals"],
    pattern: "Vertical Integration",
    difficulty: "Very Hard",
    power: "Very High",
    versatility: "Low",
    tags: ["Operations", "Cost", "Control"],
  },
  {
    kind: "playbook",
    id: "marketplace-fintech",
    title: "Marketplace + Fintech",
    description:
      "Build financial services on top of a marketplace to solve payment friction and capture new revenue.",
    whenToUse:
      "When payment infrastructure is weak, you have transaction flow, and trust is established.",
    examples: ["Mercado Pago", "Shopify Payments", "Grab Financial", "Amazon Lending"],
    pattern: "Infrastructure Adjacency",
    difficulty: "Hard",
    power: "Very High",
    versatility: "Medium",
    tags: ["Platform", "Fintech", "Expansion"],
  },
  {
    kind: "playbook",
    id: "ad-supported",
    title: "Ad-Supported Monetization",
    description:
      "Offer free or cheap access funded by ads to expand the addressable market.",
    whenToUse:
      "When a price-sensitive segment exists, you have engaged audience, and ad demand is real.",
    examples: ["Netflix ads tier", "Spotify free", "YouTube", "Hulu"],
    pattern: "Ad-Supported Monetization",
    difficulty: "Medium",
    power: "Medium",
    versatility: "High",
    tags: ["Pricing", "GTM", "Growth"],
  },
  {
    kind: "playbook",
    id: "premiumization",
    title: "Premiumization",
    description:
      "Move upmarket with premium features, materials, or service to capture higher willingness-to-pay.",
    whenToUse:
      "When the base market is commoditizing, premium demand is unmet, or the brand can support it.",
    examples: ["Apple pricing", "Starbucks Reserve", "Toyota → Lexus", "Delta Premium Economy"],
    pattern: "Premiumization",
    difficulty: "Medium",
    power: "High",
    versatility: "Medium",
    tags: ["Pricing", "Brand", "Margin"],
  },
  {
    kind: "playbook",
    id: "operational-simplicity",
    title: "Operational Simplicity",
    description:
      "Design operations for radical simplicity. Compound cost and speed advantages rivals can't match.",
    whenToUse:
      "When the industry is operationally complex, speed matters, or cost leadership is the goal.",
    examples: ["IKEA flat-pack", "Southwest single aircraft", "In-N-Out limited menu", "Costco SKU discipline"],
    pattern: "Operational Simplicity",
    difficulty: "Hard",
    power: "High",
    versatility: "Medium",
    tags: ["Operations", "Cost", "Moat"],
  },
]

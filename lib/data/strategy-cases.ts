import type { StrategyCase } from "@/lib/types"

export const strategyCases: StrategyCase[] = [
  {
    kind: "strategy-case",
    id: "netflix-ad-tier",
    company: "Netflix",
    title: "Ad-Supported Tier Launch",
    industry: "Media",
    problem: "Premium-only pricing capped growth once mature markets saturated.",
    strategicMove:
      "Launched a 45% cheaper ad tier to capture price-sensitive users without cannibalizing premium.",
    valueProposition:
      "The full Netflix library — originals, recommendations, no commitment — at a price anyone can say yes to.",
    outcome:
      "5M+ subs in one quarter. 30% larger TAM. $2B+ new ad revenue line.",
    sca:
      "$17B/year content budget rivals can't match. 15 years of viewing data powers recommendations no one can copy in under a decade.",
    pattern: "Price Segmentation",
    whyItMatters:
      "Tiered pricing captures the full willingness-to-pay curve without discounting the anchor.",
    takeaway: "When growth stalls, segment by price. Never discount the premium.",
    tags: ["Pricing", "GTM", "Subscriptions", "Growth"],
  },
  {
    kind: "strategy-case",
    id: "costco-membership",
    company: "Costco",
    title: "Membership-Gated Retail",
    industry: "Retail",
    problem: "Pure price competition with Amazon and Walmart erodes retail margins to zero.",
    strategicMove:
      "Gated store access behind an annual fee, converting thin retail margin into near-100% margin membership revenue.",
    valueProposition:
      "Guaranteed lowest per-unit prices on curated bulk goods, pre-paid through a fee that doubles as a loyalty lock.",
    outcome:
      "90%+ renewal rate. $4B+ annual membership revenue at near-100% margin. 14% gross margin vs 25%+ at Walmart.",
    sca:
      "Membership fees subsidize prices rivals can't match without bleeding cash. 4,000 SKUs (vs 120,000 at Walmart) give supplier leverage no big-box can replicate.",
    pattern: "Membership-Led Retention",
    whyItMatters:
      "Membership converts transactional retail into recurring revenue and caps defection behaviorally.",
    takeaway: "Turn transactions into recurring revenue by gating access.",
    tags: ["Loyalty", "Retention", "Membership", "Pricing"],
  },
  {
    kind: "strategy-case",
    id: "apple-ecosystem",
    company: "Apple",
    title: "Closed-Stack Ecosystem",
    industry: "Consumer Tech",
    problem: "Smartphone hardware commoditizes every three years. One-time sales can't sustain valuation.",
    strategicMove:
      "Built a closed ecosystem where each device — iPhone, Watch, AirPods, Mac — raises the value of owning the others.",
    valueProposition:
      "Every device a customer owns works together without friction. Switching means rebuilding a daily routine.",
    outcome:
      "$85B/year Services revenue growing 15%+. 2B+ active devices. 60%+ services gross margin.",
    sca:
      "Only Samsung attempts the full stack, and Samsung lacks the software. iMessage and AirDrop make switching a social cost, not a technical one.",
    pattern: "Ecosystem Lock-In",
    whyItMatters:
      "Each new device multiplies switching costs rather than adding them linearly.",
    takeaway: "Ecosystem moats compound as customers accumulate devices.",
    tags: ["Ecosystem", "Retention", "Platform", "Loyalty"],
  },
  {
    kind: "strategy-case",
    id: "amazon-prime",
    company: "Amazon",
    title: "Prime Subscription Bundle",
    industry: "E-commerce",
    problem: "One-time shoppers are unprofitable once CAC is loaded. Retention has to be engineered.",
    strategicMove:
      "Bundled fast shipping, Video, Music, and exclusive deals into a single $139 membership that crosses the value-vs-price line for most households.",
    valueProposition:
      "One membership removes friction from shopping, streaming, reading, and delivery at a price no single service could match.",
    outcome:
      "200M+ Prime members spend 4x non-members. 90%+ renewal rate. $40B+ annual membership revenue.",
    sca:
      "150+ warehouses built over 20 years. Matching same-day delivery would cost rivals $100B+ and a decade. Content costs spread across retail volume no pure streamer can replicate.",
    pattern: "Subscription Bundling",
    whyItMatters:
      "Bundles raise switching costs across multiple habits at once. Leaving means rebuilding several.",
    takeaway: "Bundles compound switching costs across every habit they touch.",
    tags: ["Bundling", "Loyalty", "Retention", "GTM"],
  },
  {
    kind: "strategy-case",
    id: "zara-supply-chain",
    company: "Zara",
    title: "Fast-Fashion Supply Chain",
    industry: "Retail",
    problem: "Fashion retailers face 6–9 month lead times, forcing bets on trends before demand is visible.",
    strategicMove:
      "Built a vertically integrated European supply chain that turns design-to-store in 14 days — 95% faster than the industry.",
    valueProposition: "Runway-inspired looks on shelves within weeks at prices that make trends affordable.",
    outcome:
      "85% full-price sell-through vs 60% industry average. Markdown rate under 15% vs 50%+ for peers.",
    sca:
      "Proximity manufacturing near European stores can't be replicated by Asia-sourced rivals without breaking their cost model. Inditex took 40 years to build the operational knowledge.",
    pattern: "Operational Agility",
    whyItMatters: "Speed compresses inventory risk and lifts full-price sell-through 20+ points.",
    takeaway: "Speed beats forecasts. Compress the cycle and inventory risk disappears.",
    tags: ["Operations", "Supply Chain", "Speed"],
  },
  {
    kind: "strategy-case",
    id: "byd-integration",
    company: "BYD",
    title: "Battery-to-Vehicle Integration",
    industry: "Automotive",
    problem: "EVs cost $10K+ more than gas cars, capping the market to subsidized buyers.",
    strategicMove:
      "Integrated vertically from battery cells and chips up to finished vehicles, owning 70%+ of the bill of materials internally.",
    valueProposition:
      "Quality EVs priced against gas cars, turning electric ownership into a mainstream economic choice.",
    outcome:
      "Passed Tesla in global EV sales at 3M+ units. 20% cost advantage over pure-play rivals. Higher gross margin than Tesla.",
    sca:
      "Owning LFP batteries — the single largest cost in an EV — structurally caps rival margins. Rebuilding the same stack requires $30B+ and 10+ years.",
    pattern: "Vertical Integration",
    whyItMatters:
      "Owning the highest-cost input turns pricing power into a structural advantage, not a temporary one.",
    takeaway: "Own the highest-cost input. Pricing power becomes structural.",
    tags: ["Operations", "Cost", "Integration"],
  },
  {
    kind: "strategy-case",
    id: "mercado-libre-fintech",
    company: "Mercado Libre",
    title: "Marketplace + Fintech Adjacency",
    industry: "E-commerce",
    problem: "70% of LatAm consumers had no credit card. E-commerce TAM was capped regardless of marketplace quality.",
    strategicMove:
      "Built Mercado Pago, Crédito, and Envíos as owned infrastructure — not third-party dependencies.",
    valueProposition:
      "A single platform to buy, sell, pay, and borrow across LatAm — built for markets where banks and logistics are weak.",
    outcome:
      "Fintech revenue surpassed 50% of total. $15B+ annual payment volume outside the marketplace. Unlocked e-commerce for the previously unbanked.",
    sca:
      "15 years of LatAm credit risk data can't be replicated without comparable volume. Licenses across 18 countries take rivals years to acquire.",
    pattern: "Infrastructure Adjacency",
    whyItMatters:
      "Building missing infrastructure creates adjacent revenue lines that outgrow the original business.",
    takeaway: "Build the missing infrastructure. It will outgrow the original business.",
    tags: ["Platform", "Fintech", "Expansion", "Adjacency"],
  },
  {
    kind: "strategy-case",
    id: "shopify-merchant-os",
    company: "Shopify",
    title: "Full-Stack Commerce OS",
    industry: "SaaS",
    problem: "Selling on Amazon forces merchants to surrender customers, brand, and pricing power to the marketplace.",
    strategicMove:
      "Built a full-stack commerce OS — storefront, payments, fulfillment, capital — that positions Shopify against Amazon, not for it.",
    valueProposition:
      "Run a modern DTC business without technical expertise. Merchants keep their customers, brand, and data.",
    outcome:
      "Powers 10%+ of US e-commerce. $260B+ annual GMV. 50%+ gross margin with Payments attached.",
    sca:
      "10,000+ app integrations create switching costs no new platform can match overnight. Shopify wins when merchants win — an alignment Amazon is structurally unable to copy.",
    pattern: "Ecosystem Enablement",
    whyItMatters:
      "Aligning platform incentives with customer incentives creates loyalty pure rent-extraction platforms can't match.",
    takeaway: "Align your incentives with customers'. Rent-extracting platforms can't.",
    tags: ["Platform", "SaaS", "Ecosystem", "Retention"],
  },
  {
    kind: "strategy-case",
    id: "tsmc-foundry",
    company: "TSMC",
    title: "Pure-Play Foundry Model",
    industry: "Semiconductors",
    problem: "Chip fabs cost $20B+ with payback five years out. Most firms can't underwrite the risk.",
    strategicMove:
      "Committed to a pure-play foundry model — refused to design chips — turning every fabless company from a competitor into a customer.",
    valueProposition:
      "The world's most advanced chip manufacturing, available to any designer, without ever competing with their roadmap.",
    outcome:
      "55%+ global foundry share. 90%+ share at leading-edge nodes. $40B+ annual R&D.",
    sca:
      "30+ years of cumulative process knowledge across every node transition. Intel and Samsung have spent more capital and still trail.",
    pattern: "Capital Intensity Moat",
    whyItMatters:
      "Capital requirements become durable barriers only when paired with compounding process knowledge.",
    takeaway: "Capital is cheap. Decades of process knowledge aren't.",
    tags: ["Operations", "Scale", "Moat"],
  },
  {
    kind: "strategy-case",
    id: "spotify-freemium",
    company: "Spotify",
    title: "Freemium Conversion Engine",
    industry: "Media",
    problem: "Label royalties consume 70%+ of streaming revenue, leaving thin margins on subscriptions alone.",
    strategicMove:
      "Used a free, ad-supported tier as an acquisition engine, converting 40%+ of free users to premium over time.",
    valueProposition:
      "All the music ever recorded, personalized to each listener's taste — free, with a clear path to ad-free premium.",
    outcome: "550M+ total users. 220M+ paying subscribers. ~30% global streaming share.",
    sca:
      "15 years of listening data creates recommendation quality rivals can't match. Playlists migrate with the platform, not with the music — a social lock-in.",
    pattern: "Freemium Conversion",
    whyItMatters:
      "A free tier funded by ads subsidizes acquisition that paid-only rivals eat from margin.",
    takeaway: "Free-with-ads is acquisition. Paid-only rivals eat that cost from margin.",
    tags: ["Pricing", "GTM", "Growth", "Subscriptions"],
  },
  {
    kind: "strategy-case",
    id: "unitedhealth-optum",
    company: "UnitedHealth",
    title: "Vertical Value Capture via Optum",
    industry: "Healthcare",
    problem: "Insurance margins are capped at 85% medical loss ratio by regulation. No room to differentiate on price.",
    strategicMove:
      "Built Optum as a PBM and care delivery arm, capturing margin at three points in the value chain instead of one.",
    valueProposition:
      "Integrated insurance, pharmacy, and care — coordinated to lower employer cost and member friction.",
    outcome:
      "Optum now generates more profit than the insurance business. UNH is the largest US healthcare company by revenue at $370B+.",
    sca:
      "Data across claims, prescriptions, and clinical encounters enables risk modeling no single-layer rival can match. Physician groups and PBM contracts take decades to assemble.",
    pattern: "Vertical Value Capture",
    whyItMatters:
      "Owning multiple layers captures margin that flows between layers when they are independent.",
    takeaway: "Own multiple layers. Capture the margin that flows between them.",
    tags: ["Integration", "Healthcare", "Data"],
  },
  {
    kind: "strategy-case",
    id: "nvidia-cuda",
    company: "NVIDIA",
    title: "CUDA Developer Lock-In",
    industry: "Semiconductors",
    problem: "Gaming GPU demand is cyclical. Pure hardware competition converges to commodity margins.",
    strategicMove:
      "Invested 15 years in CUDA before AI demand arrived, turning every CUDA-trained developer into a switching cost against any future competitor.",
    valueProposition:
      "The fastest path from AI research to deployed product — hardware paired with a software stack developers already know.",
    outcome:
      "$3T+ market cap. 80%+ share of AI accelerators. Data center revenue passed gaming by 5x within two years.",
    sca:
      "Millions of CUDA developers and every AI research paper built on the stack. AMD and Intel have competitive silicon but can't break the software lock-in.",
    pattern: "Platform Ecosystem",
    whyItMatters:
      "Software ecosystems compound silently for years, then lock out rivals the moment demand arrives.",
    takeaway: "Build developer lock-in years before the demand arrives.",
    tags: ["Platform", "AI", "Ecosystem", "Lock-in"],
  },
]

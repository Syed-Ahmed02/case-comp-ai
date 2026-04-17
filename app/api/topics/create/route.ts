import { NextResponse } from "next/server"
import { z } from "zod"
import { getConvexClient } from "@/lib/aggregator/convex-client"
import { api } from "@/convex/_generated/api"

export const dynamic = "force-dynamic"

const bodySchema = z.object({
  name: z.string().min(1).max(120),
  query: z.string().min(1).max(500),
  category: z.enum([
    "consulting",
    "strategy",
    "gtm",
    "loyalty-retention",
    "marketing",
    "innovation",
    "ai",
    "industry",
    "other",
  ]),
  description: z.string().max(500).optional(),
  includeDomains: z.array(z.string()).optional(),
  excludeDomains: z.array(z.string()).optional(),
  freshnessDays: z.number().int().positive().max(365).optional(),
  enabled: z.boolean().optional(),
})

export async function POST(req: Request) {
  let parsed
  try {
    parsed = bodySchema.parse(await req.json())
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid payload", details: (err as Error).message },
      { status: 400 },
    )
  }

  const client = getConvexClient()
  if (!client) {
    return NextResponse.json(
      {
        error:
          "Convex not configured. Set NEXT_PUBLIC_CONVEX_URL to persist topics.",
      },
      { status: 503 },
    )
  }

  try {
    const id = await client.mutation(api.topics.create, parsed)
    return NextResponse.json({ id })
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

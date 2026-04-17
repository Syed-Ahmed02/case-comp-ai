import { NextResponse } from "next/server"
import { z } from "zod"
import { getConvexClient } from "@/lib/aggregator/convex-client"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"

export const dynamic = "force-dynamic"

const patchSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  query: z.string().min(1).max(500).optional(),
  category: z
    .enum([
      "consulting",
      "strategy",
      "gtm",
      "loyalty-retention",
      "marketing",
      "innovation",
      "ai",
      "industry",
      "other",
    ])
    .optional(),
  description: z.string().max(500).optional(),
  includeDomains: z.array(z.string()).optional(),
  excludeDomains: z.array(z.string()).optional(),
  freshnessDays: z.number().int().positive().max(365).optional(),
  enabled: z.boolean().optional(),
})

function requireConvex() {
  const client = getConvexClient()
  if (!client) {
    return {
      client: null as null,
      response: NextResponse.json(
        { error: "Convex not configured" },
        { status: 503 },
      ),
    }
  }
  return { client, response: null }
}

export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params
  let body
  try {
    body = patchSchema.parse(await req.json())
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid payload", details: (err as Error).message },
      { status: 400 },
    )
  }
  const { client, response } = requireConvex()
  if (!client) return response
  try {
    await client.mutation(api.topics.update, {
      id: id as Id<"topics">,
      ...body,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

export async function DELETE(
  _req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params
  const { client, response } = requireConvex()
  if (!client) return response
  try {
    await client.mutation(api.topics.remove, { id: id as Id<"topics"> })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

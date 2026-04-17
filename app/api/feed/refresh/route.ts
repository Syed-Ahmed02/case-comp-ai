import { NextResponse } from "next/server"
import { ingestAll } from "@/lib/aggregator/ingest"

export const maxDuration = 60
export const dynamic = "force-dynamic"

function authorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return true // no secret configured → open in dev
  const header = req.headers.get("authorization") ?? ""
  const fromQuery = new URL(req.url).searchParams.get("secret")
  return header === `Bearer ${secret}` || fromQuery === secret
}

export async function POST(req: Request) {
  if (!authorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  let topicIds: string[] | undefined
  try {
    const body = (await req.json().catch(() => ({}))) as {
      topicIds?: string[]
    }
    topicIds = body?.topicIds
  } catch {
    topicIds = undefined
  }

  try {
    const summary = await ingestAll({ topicIds })
    return NextResponse.json(summary)
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

export async function GET(req: Request) {
  // Supports Vercel Cron which issues GET requests
  if (!authorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }
  try {
    const summary = await ingestAll()
    return NextResponse.json(summary)
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

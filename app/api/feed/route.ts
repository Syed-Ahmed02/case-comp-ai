import { NextResponse } from "next/server"
import { listRecentArticles } from "@/lib/aggregator/store"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const limit = Math.min(Number(searchParams.get("limit") ?? 50), 200)
  try {
    const articles = await listRecentArticles(limit)
    return NextResponse.json({ articles })
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

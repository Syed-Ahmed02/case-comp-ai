import { NextResponse } from "next/server"
import { listTopics } from "@/lib/aggregator/store"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const topics = await listTopics()
    return NextResponse.json({ topics })
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    )
  }
}

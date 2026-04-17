import { streamText, stepCountIs } from "ai"
import { z } from "zod"
import { chatModel, DEFAULT_MODEL } from "@/lib/ai/openrouter"
import { caseCompWebSearch, hasExaKey } from "@/lib/ai/exa"
import { buildSystemPrompt } from "@/lib/ai/prompts"
import type { AnswerMode } from "@/lib/types"

export const maxDuration = 30

const bodySchema = z.object({
  prompt: z.string().min(1).max(2000),
  mode: z.enum(["library", "web", "hybrid"]).optional(),
  model: z.string().optional(),
})

export async function POST(req: Request) {
  let parsed
  try {
    parsed = bodySchema.parse(await req.json())
  } catch {
    return new Response("Invalid request body", { status: 400 })
  }

  let mode: AnswerMode = parsed.mode ?? "hybrid"
  if ((mode === "web" || mode === "hybrid") && !hasExaKey()) {
    mode = "library"
  }

  const system = buildSystemPrompt(mode)
  const needsSearch = mode === "web" || mode === "hybrid"

  let model
  try {
    model = chatModel(parsed.model ?? DEFAULT_MODEL)
  } catch (err) {
    return new Response((err as Error).message, { status: 500 })
  }

  const tools = needsSearch
    ? { webSearch: caseCompWebSearch({ numResults: 6 }) }
    : undefined

  const result = streamText({
    model,
    system,
    prompt: parsed.prompt.trim(),
    tools,
    stopWhen: needsSearch ? stepCountIs(4) : undefined,
  })

  return result.toTextStreamResponse({
    headers: {
      "x-answer-mode": mode,
      "x-answer-model": parsed.model ?? DEFAULT_MODEL,
    },
  })
}

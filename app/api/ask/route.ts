import { streamText } from "ai"
import { buildAIContext } from "@/lib/data"

export const maxDuration = 30

export async function POST(req: Request) {
  const { prompt } = (await req.json()) as { prompt?: string }

  if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
    return new Response("Prompt is required", { status: 400 })
  }

  const corpus = buildAIContext()

  const system = `You are the strategic intelligence assistant inside "Road to Glory" — a private reference library of strategy cases, AI use cases, signals, future signals, and playbooks curated by the user.

Your job is to answer the user's question using ONLY the information in the corpus below. Do not invent companies, facts, or numbers. If the corpus does not contain a good answer, say so plainly and suggest what kind of entry would help.

How to answer:
- Be direct and specific. Lead with the answer, then support it.
- Cite entries by their title in bold, e.g. **Netflix — Price Segmentation**.
- When you cite multiple entries, group them by pattern or theme.
- Use short paragraphs and tight bullet lists. No filler, no corporate tone.
- Never use the words "leverage", "synergy", "cutting-edge", "robust", or "transformational".
- Keep the answer under 250 words unless the question is broad.

Corpus:

${corpus}`

  const result = streamText({
    model: "openai/gpt-5-mini",
    system,
    prompt: prompt.trim(),
  })

  return result.toTextStreamResponse()
}

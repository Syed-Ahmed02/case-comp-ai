import { generateObject } from "ai"
import { z } from "zod"
import { chatModel, FAST_MODEL } from "@/lib/ai/openrouter"

const summarySchema = z.object({
  summary: z
    .string()
    .describe("2-3 sentence plain-English summary focused on the strategic angle."),
  whyItMatters: z
    .string()
    .describe(
      "One sentence on why this matters to a case-competition competitor. Avoid fluff.",
    ),
  tags: z
    .array(z.string())
    .max(8)
    .describe(
      "3-6 short lowercase tags (company names, patterns, industries, mechanisms).",
    ),
})

export type ArticleSummary = z.infer<typeof summarySchema>

export async function summarizeArticle(input: {
  title: string
  url: string
  excerpt?: string
  text?: string
}): Promise<ArticleSummary | null> {
  const content = (input.text ?? input.excerpt ?? "").slice(0, 6000)
  if (!content) return null

  try {
    const { object } = await generateObject({
      model: chatModel(FAST_MODEL),
      schema: summarySchema,
      prompt: `You are summarizing a web article for a case-competition knowledge base.

Title: ${input.title}
URL: ${input.url}

Article content:
${content}

Write a tight, strategic summary. No corporate fluff. Never use "leverage", "synergy", "cutting-edge", "robust", or "transformational".`,
    })
    return object
  } catch (err) {
    console.error("summarizeArticle failed:", (err as Error).message)
    return null
  }
}

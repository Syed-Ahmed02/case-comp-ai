import { describe, expect, it } from "vitest"
import { z } from "zod"

// Mirrors the schema used in app/api/ask/route.ts. Kept in sync so we can
// regression-test the request contract without booting Next.js.
const bodySchema = z.object({
  prompt: z.string().min(1).max(2000),
  mode: z.enum(["library", "web", "hybrid"]).optional(),
  model: z.string().optional(),
})

describe("ask route body validation", () => {
  it("accepts a minimal valid body", () => {
    const r = bodySchema.safeParse({ prompt: "hello" })
    expect(r.success).toBe(true)
  })

  it("rejects empty prompt", () => {
    const r = bodySchema.safeParse({ prompt: "" })
    expect(r.success).toBe(false)
  })

  it("rejects unknown mode", () => {
    const r = bodySchema.safeParse({ prompt: "x", mode: "other" })
    expect(r.success).toBe(false)
  })

  it("accepts valid modes", () => {
    for (const mode of ["library", "web", "hybrid"] as const) {
      const r = bodySchema.safeParse({ prompt: "x", mode })
      expect(r.success).toBe(true)
    }
  })

  it("rejects oversized prompt", () => {
    const r = bodySchema.safeParse({ prompt: "a".repeat(2001) })
    expect(r.success).toBe(false)
  })
})

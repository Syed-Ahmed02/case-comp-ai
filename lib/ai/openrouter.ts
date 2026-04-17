import { createOpenRouter } from "@openrouter/ai-sdk-provider"

// Centralized OpenRouter client. The API key is read server-side only.
// We default to a fast, cheap model good for summarization + chat; callers can
// override via the `model` argument.
export const DEFAULT_MODEL = "openai/gpt-4o-mini"
export const FAST_MODEL = "openai/gpt-4o-mini"
export const SMART_MODEL = "anthropic/claude-sonnet-4"

let _client: ReturnType<typeof createOpenRouter> | null = null

function getClient() {
  if (_client) return _client
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    throw new Error(
      "OPENROUTER_API_KEY is not set. Add it to your environment.",
    )
  }
  _client = createOpenRouter({ apiKey })
  return _client
}

export function chatModel(model: string = DEFAULT_MODEL) {
  return getClient().chat(model)
}

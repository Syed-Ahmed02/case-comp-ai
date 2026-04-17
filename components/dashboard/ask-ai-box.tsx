"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Search, ArrowRight, Command, Sparkles, X, Globe, Library, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { AnswerMarkdown } from "@/components/answer-markdown"
import type { AnswerMode } from "@/lib/types"

const suggestedQueries = [
  "Find examples of vertical integration",
  "Subscription bundling strategies",
  "How did Netflix segment pricing?",
  "AI use cases in retail",
]

const MODES: { id: AnswerMode; label: string; icon: typeof Library }[] = [
  { id: "hybrid", label: "Hybrid", icon: Layers },
  { id: "library", label: "Library", icon: Library },
  { id: "web", label: "Web", icon: Globe },
]

export function AskAIBox() {
  const [query, setQuery] = useState("")
  const [mode, setMode] = useState<AnswerMode>("hybrid")
  const [isFocused, setIsFocused] = useState(false)
  const [answer, setAnswer] = useState("")
  const [status, setStatus] = useState<"idle" | "streaming" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [activeMode, setActiveMode] = useState<AnswerMode | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const submit = useCallback(
    async (question: string, runMode: AnswerMode) => {
      const trimmed = question.trim()
      if (!trimmed) return

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      setAnswer("")
      setErrorMessage(null)
      setStatus("streaming")
      setActiveMode(runMode)

      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: trimmed, mode: runMode }),
          signal: controller.signal,
        })

        if (!res.ok || !res.body) {
          const text = await res.text().catch(() => "")
          throw new Error(text || `Request failed (${res.status})`)
        }

        const serverMode = res.headers.get("x-answer-mode") as AnswerMode | null
        if (serverMode) setActiveMode(serverMode)

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let full = ""
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          full += decoder.decode(value, { stream: true })
          setAnswer(full)
        }
        setStatus("idle")
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        console.error("ask ai error:", err)
        setErrorMessage(
          "Something went wrong reaching the AI. Check that OPENROUTER_API_KEY (and EXA_API_KEY for web modes) are set, or try again.",
        )
        setStatus("error")
      }
    },
    [],
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submit(query, mode)
  }

  const handleSuggestion = (s: string) => {
    setQuery(s)
    submit(s, mode)
  }

  const clear = () => {
    abortRef.current?.abort()
    setAnswer("")
    setQuery("")
    setStatus("idle")
    setErrorMessage(null)
    setActiveMode(null)
  }

  const hasAnswerArea = status !== "idle" || answer.length > 0 || errorMessage

  return (
    <section
      className={cn(
        "rounded-lg border bg-card shadow-sm transition-all",
        isFocused ? "border-accent/50 ring-2 ring-accent/20" : "border-border",
      )}
    >
      <form onSubmit={handleSubmit} className="p-5">
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask anything about strategy, AI, or the cases here..."
            className="w-full rounded-lg border border-border bg-secondary/50 py-4 pl-12 pr-32 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50"
            disabled={status === "streaming"}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <kbd className="hidden sm:flex items-center gap-1 rounded border border-border bg-card px-2 py-1 text-[10px] font-mono text-muted-foreground">
              <Command className="h-3 w-3" />K
            </kbd>
            <Button
              type="submit"
              size="sm"
              className="gap-1.5 h-8 bg-primary hover:bg-primary/90"
              disabled={!query.trim() || status === "streaming"}
            >
              {status === "streaming" ? "Thinking..." : "Ask"}
              {status !== "streaming" && <ArrowRight className="h-3 w-3" />}
            </Button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {suggestedQueries.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestion(suggestion)}
                disabled={status === "streaming"}
                className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-full border border-border bg-secondary/30 p-1">
            {MODES.map((m) => {
              const Icon = m.icon
              const active = mode === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  disabled={status === "streaming"}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-pressed={active}
                >
                  <Icon className="h-3 w-3" />
                  {m.label}
                </button>
              )
            })}
          </div>
        </div>
      </form>

      {hasAnswerArea && (
        <div className="border-t border-border">
          <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="text-xs font-semibold text-foreground">Answer</span>
              {activeMode && (
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  {activeMode}
                </span>
              )}
              {status === "streaming" && (
                <span className="text-[10px] text-muted-foreground">Streaming...</span>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clear}
              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
              aria-label="Clear answer"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="px-5 py-4">
            {errorMessage ? (
              <p className="text-sm text-destructive leading-relaxed">{errorMessage}</p>
            ) : answer.length === 0 && status === "streaming" ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 animate-pulse text-primary" />
                <span>
                  {activeMode === "library"
                    ? "Searching the corpus…"
                    : activeMode === "web"
                      ? "Searching the web…"
                      : "Thinking…"}
                </span>
              </div>
            ) : (
              <AnswerMarkdown text={answer} />
            )}
          </div>
        </div>
      )}
    </section>
  )
}

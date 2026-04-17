"use client"

import { useCallback, useEffect, useState, useSyncExternalStore } from "react"
import type { AnyItem, ItemKind, ViewRef } from "@/lib/types"

const STORAGE_KEY = "rtg:views"

let memoryStore: ViewRef[] = []
let hydrated = false
const listeners = new Set<() => void>()

function read(): ViewRef[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (x): x is ViewRef =>
        x &&
        typeof x.kind === "string" &&
        typeof x.id === "string" &&
        typeof x.viewCount === "number" &&
        typeof x.lastViewedAt === "number",
    )
  } catch {
    return []
  }
}

function write(next: ViewRef[]) {
  memoryStore = next
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l())
}

function ensureHydrated() {
  if (hydrated || typeof window === "undefined") return
  memoryStore = read()
  hydrated = true
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  ensureHydrated()
  return () => {
    listeners.delete(cb)
  }
}

function getSnapshot() {
  return memoryStore
}

const SERVER_SNAPSHOT: ViewRef[] = []
function getServerSnapshot() {
  return SERVER_SNAPSHOT
}

function extractPattern(item: AnyItem): string | undefined {
  if ("pattern" in item && typeof item.pattern === "string") return item.pattern
  return undefined
}

export function useViews() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      memoryStore = read()
      listeners.forEach((l) => l())
    }
    window.addEventListener("storage", handler)
    return () => window.removeEventListener("storage", handler)
  }, [])

  const recordView = useCallback((item: AnyItem) => {
    const { kind, id } = item
    const pattern = extractPattern(item)
    const existing = memoryStore.find((v) => v.kind === kind && v.id === id)
    if (existing) {
      write(
        memoryStore.map((v) =>
          v.kind === kind && v.id === id
            ? { ...v, viewCount: v.viewCount + 1, lastViewedAt: Date.now(), pattern }
            : v,
        ),
      )
    } else {
      write([...memoryStore, { kind, id, viewCount: 1, lastViewedAt: Date.now(), pattern }])
    }
  }, [])

  const getTopPatterns = useCallback(
    (topN = 5): { pattern: string; count: number }[] => {
      const counts: Record<string, number> = {}
      for (const v of items) {
        if (v.pattern) {
          counts[v.pattern] = (counts[v.pattern] ?? 0) + v.viewCount
        }
      }
      return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, topN)
        .map(([pattern, count]) => ({ pattern, count }))
    },
    [items],
  )

  const getFrequentItems = useCallback(
    (topN = 10): ViewRef[] => {
      return [...items].sort((a, b) => b.viewCount - a.viewCount).slice(0, topN)
    },
    [items],
  )

  const getViewCount = useCallback(
    (kind: ItemKind, id: string): number => {
      return items.find((v) => v.kind === kind && v.id === id)?.viewCount ?? 0
    },
    [items],
  )

  return { items, recordView, getTopPatterns, getFrequentItems, getViewCount, ready }
}

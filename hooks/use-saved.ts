"use client"

import { useCallback, useEffect, useState, useSyncExternalStore } from "react"
import type { ItemKind, SavedRef } from "@/lib/types"

const STORAGE_KEY = "rtg:saved-items"

// Module-level store so every component sees the same state without prop drilling.
let memoryStore: SavedRef[] = []
let hydrated = false
const listeners = new Set<() => void>()

function read(): SavedRef[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (x): x is SavedRef =>
        x &&
        typeof x.kind === "string" &&
        typeof x.id === "string" &&
        typeof x.savedAt === "number",
    )
  } catch {
    return []
  }
}

function write(next: SavedRef[]) {
  memoryStore = next
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* quota or private mode — ignore */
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

// Always return the same empty array reference on the server to avoid
// useSyncExternalStore "getServerSnapshot returned a different value" warnings.
const SERVER_SNAPSHOT: SavedRef[] = []
function getServerSnapshot() {
  return SERVER_SNAPSHOT
}

type KeyInput = { kind: ItemKind; id: string }

function resolveKey(a: KeyInput | ItemKind, b?: string): { kind: ItemKind; id: string } {
  if (typeof a === "string") return { kind: a, id: b as string }
  return { kind: a.kind, id: a.id }
}

export function useSaved() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Track client-side hydration so components can avoid flashing the
  // wrong state between SSR and first client render.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setReady(true)
  }, [])

  // Cross-tab sync
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      memoryStore = read()
      listeners.forEach((l) => l())
    }
    window.addEventListener("storage", handler)
    return () => window.removeEventListener("storage", handler)
  }, [])

  const isSaved = useCallback(
    (a: KeyInput | ItemKind, b?: string): boolean => {
      const { kind, id } = resolveKey(a, b)
      return items.some((i) => i.kind === kind && i.id === id)
    },
    [items],
  )

  const toggle = useCallback((a: KeyInput | ItemKind, b?: string) => {
    const { kind, id } = resolveKey(a, b)
    const exists = memoryStore.some((i) => i.kind === kind && i.id === id)
    if (exists) {
      write(memoryStore.filter((i) => !(i.kind === kind && i.id === id)))
    } else {
      write([...memoryStore, { kind, id, savedAt: Date.now() }])
    }
  }, [])

  const remove = useCallback((a: KeyInput | ItemKind, b?: string) => {
    const { kind, id } = resolveKey(a, b)
    write(memoryStore.filter((i) => !(i.kind === kind && i.id === id)))
  }, [])

  const clear = useCallback(() => {
    write([])
  }, [])

  return { items, isSaved, toggle, remove, clear, ready }
}

"use client"

import { useCallback, useEffect, useState, useSyncExternalStore } from "react"
import type { AnyItem, ItemKind, ReviewRef } from "@/lib/types"

const STORAGE_KEY = "rtg:reviews"
const STREAK_KEY = "rtg:streak"

let memoryStore: ReviewRef[] = []
let hydrated = false
const listeners = new Set<() => void>()

function read(): ReviewRef[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (x): x is ReviewRef =>
        x &&
        typeof x.kind === "string" &&
        typeof x.id === "string" &&
        typeof x.lastReviewedAt === "number" &&
        typeof x.reviewCount === "number",
    )
  } catch {
    return []
  }
}

function write(next: ReviewRef[]) {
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

const SERVER_SNAPSHOT: ReviewRef[] = []
function getServerSnapshot() {
  return SERVER_SNAPSHOT
}

interface StreakData {
  count: number
  lastDate: string
}

function readStreak(): StreakData {
  if (typeof window === "undefined") return { count: 0, lastDate: "" }
  try {
    const raw = window.localStorage.getItem(STREAK_KEY)
    if (!raw) return { count: 0, lastDate: "" }
    return JSON.parse(raw) as StreakData
  } catch {
    return { count: 0, lastDate: "" }
  }
}

function updateStreak(): number {
  const today = new Date().toDateString()
  const data = readStreak()

  if (data.lastDate === today) {
    return data.count
  }

  const yesterday = new Date(Date.now() - 86400000).toDateString()
  const newCount = data.lastDate === yesterday ? data.count + 1 : 1

  try {
    window.localStorage.setItem(STREAK_KEY, JSON.stringify({ count: newCount, lastDate: today }))
  } catch {
    /* ignore */
  }
  return newCount
}

const DAY_MS = 24 * 60 * 60 * 1000

export function useReviews() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [ready, setReady] = useState(false)
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    setReady(true)
    setStreak(readStreak().count)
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

  const markReviewed = useCallback((kind: ItemKind, id: string) => {
    const existing = memoryStore.find((i) => i.kind === kind && i.id === id)
    if (existing) {
      write(
        memoryStore.map((i) =>
          i.kind === kind && i.id === id
            ? { ...i, lastReviewedAt: Date.now(), reviewCount: i.reviewCount + 1 }
            : i,
        ),
      )
    } else {
      write([...memoryStore, { kind, id, lastReviewedAt: Date.now(), reviewCount: 1 }])
    }
    const newStreak = updateStreak()
    setStreak(newStreak)
  }, [])

  const getReview = useCallback(
    (kind: ItemKind, id: string): ReviewRef | undefined => {
      return items.find((i) => i.kind === kind && i.id === id)
    },
    [items],
  )

  const getDueItems = useCallback(
    (allItems: AnyItem[], windowDays = 7): AnyItem[] => {
      const now = Date.now()
      const threshold = windowDays * DAY_MS
      const reviewMap = new Map(items.map((r) => [`${r.kind}:${r.id}`, r]))

      const due: Array<{ item: AnyItem; lastReviewedAt: number }> = []
      for (const item of allItems) {
        const key = `${item.kind}:${item.id}`
        const review = reviewMap.get(key)
        if (!review) {
          due.push({ item, lastReviewedAt: 0 })
        } else if (now - review.lastReviewedAt > threshold) {
          due.push({ item, lastReviewedAt: review.lastReviewedAt })
        }
      }

      due.sort((a, b) => a.lastReviewedAt - b.lastReviewedAt)
      return due.slice(0, 7).map((d) => d.item)
    },
    [items],
  )

  return { items, markReviewed, getReview, getDueItems, streak, ready }
}

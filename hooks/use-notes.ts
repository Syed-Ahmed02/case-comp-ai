"use client"

import { useCallback, useEffect, useState, useSyncExternalStore } from "react"

const STORAGE_KEY = "rtg:notes"

// Lightweight note storage keyed by a stable reference string (e.g.
// `article:<canonicalUrl>` or `strategy-case:<id>`). Stored in localStorage
// for the local-first MVP and designed to be swappable with a server-backed
// notes service later without changing the call sites.

export interface Note {
  key: string
  text: string
  tags: string[]
  updatedAt: number
}

type NotesState = Record<string, Note>

let memoryStore: NotesState = {}
let hydrated = false
const listeners = new Set<() => void>()

function read(): NotesState {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object") return {}
    return parsed as NotesState
  } catch {
    return {}
  }
}

function write(next: NotesState) {
  memoryStore = next
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* ignore quota */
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

const SERVER_SNAPSHOT: NotesState = {}
function getServerSnapshot() {
  return SERVER_SNAPSHOT
}

export function useNotes() {
  const notes = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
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

  const get = useCallback(
    (key: string): Note | undefined => notes[key],
    [notes],
  )

  const set = useCallback(
    (key: string, text: string, tags: string[] = []) => {
      const next = { ...memoryStore }
      const trimmed = text.trim()
      if (!trimmed && tags.length === 0) {
        delete next[key]
      } else {
        next[key] = { key, text: trimmed, tags, updatedAt: Date.now() }
      }
      write(next)
    },
    [],
  )

  const remove = useCallback((key: string) => {
    const next = { ...memoryStore }
    delete next[key]
    write(next)
  }, [])

  return { notes, get, set, remove, ready }
}

export function articleNoteKey(canonicalUrl: string): string {
  return `article:${canonicalUrl}`
}

export function itemNoteKey(kind: string, id: string): string {
  return `${kind}:${id}`
}

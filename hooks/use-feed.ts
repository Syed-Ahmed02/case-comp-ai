"use client"

import { useCallback, useEffect, useState } from "react"
import type { Article } from "@/lib/types"

interface UseFeedState {
  articles: Article[]
  loading: boolean
  refreshing: boolean
  error: string | null
}

export function useFeed(limit = 50) {
  const [state, setState] = useState<UseFeedState>({
    articles: [],
    loading: true,
    refreshing: false,
    error: null,
  })

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/feed?limit=${limit}`)
      if (!res.ok) throw new Error(`Failed (${res.status})`)
      const json = (await res.json()) as { articles: Article[] }
      setState((s) => ({
        ...s,
        articles: json.articles,
        loading: false,
        error: null,
      }))
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: (err as Error).message,
      }))
    }
  }, [limit])

  useEffect(() => {
    load()
  }, [load])

  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, refreshing: true, error: null }))
    try {
      const res = await fetch(`/api/feed/refresh`, { method: "POST" })
      if (!res.ok) {
        const msg = await res.text().catch(() => "")
        throw new Error(msg || `Refresh failed (${res.status})`)
      }
      await load()
    } catch (err) {
      setState((s) => ({ ...s, error: (err as Error).message }))
    } finally {
      setState((s) => ({ ...s, refreshing: false }))
    }
  }, [load])

  return { ...state, reload: load, refresh }
}

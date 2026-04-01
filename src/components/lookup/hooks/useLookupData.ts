"use client"

import type { BaseOption, LookupAdapter, PageResult, TreeOption } from "../types/base"
import { DEFAULT_PAGE_SIZE } from "../types/constants"
import { dedupeByIdPreferLeft } from "../utils/data"
import { useInfiniteQuery } from "@tanstack/react-query"
import * as React from "react"

type MergeMode = "preferLive" | "preferSeed"

type Args<TId extends string | number, T extends BaseOption<TId> | TreeOption<TId>> = {
  open: boolean
  adapter: LookupAdapter<T, TId>
  searchTerm: string
  searchBy?: string
  searchMatch?: string
  pageSize?: number
  extra?: Record<string, unknown>
  extraKey?: string
  seedItems?: T[]
  mergeMode?: MergeMode
}

export function useLookupData<TId extends string | number, T extends BaseOption<TId> | TreeOption<TId>>(
  args: Args<TId, T>
) {
  const {
    open,
    adapter,
    searchTerm,
    searchBy,
    searchMatch,
    pageSize = DEFAULT_PAGE_SIZE,
    extra,
    extraKey,
    seedItems = [],
    mergeMode = "preferLive",
  } = args

  const keyExtra = React.useMemo(() => extraKey ?? (extra ? JSON.stringify(extra) : ""), [extra, extraKey])

  const query = useInfiniteQuery<PageResult<T>>({
    queryKey: ["lookup", adapter.key, searchTerm, searchBy, searchMatch, pageSize, keyExtra],
    queryFn: async ({ pageParam = null }) =>
      await adapter.getPage({
        cursor: pageParam as string | null,
        pageSize,
        searchTerm,
        searchBy,
        searchMatch,
        extra,
      }),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: open,
    staleTime: 30_000,
    gcTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  })

  const liveItems = React.useMemo<T[]>(() => query.data?.pages.flatMap((p) => p.items) ?? [], [query.data])

  const totalCount = React.useMemo<number | null>(() => {
    const pages = query.data?.pages ?? []
    for (const p of pages) {
      if (p.totalCount != null) return p.totalCount
    }
    return null
  }, [query.data])

  const items = React.useMemo<T[]>(() => {
    return mergeMode === "preferSeed"
      ? dedupeByIdPreferLeft<TId, T>([...seedItems, ...liveItems])
      : dedupeByIdPreferLeft<TId, T>([...liveItems, ...seedItems])
  }, [mergeMode, seedItems, liveItems])

  return { ...query, items, totalCount }
}

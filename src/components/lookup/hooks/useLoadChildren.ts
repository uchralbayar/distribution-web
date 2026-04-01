"use client"

import type { LookupAdapter, TreeOption } from "../types/base"
import wait from "@/lib/wait"
import * as React from "react"

type Args<TId extends string | number, T extends TreeOption<TId>> = {
  adapter: LookupAdapter<T, TId>
  baseItems: T[]
  pageSize?: number
  searchTerm?: string
  searchBy?: string
  searchMatch?: string
  extra?: Record<string, unknown>
  depKey?: string
}

export function useLoadChildren<TId extends string | number, T extends TreeOption<TId>>(
  args: Args<TId, T>
) {
  const { adapter, baseItems, pageSize, searchTerm, searchBy, searchMatch, extra, depKey } = args

  // id -> children cache
  const [childrenMap, setChildrenMap] = React.useState<Map<TId, T[]>>(new Map())
  const [loading, setLoading] = React.useState<Set<TId>>(new Set())

  // depKey өөрчлөгдөхөд cache reset
  React.useEffect(() => {
    setChildrenMap(new Map())
    setLoading(new Set())
  }, [depKey])

  const hasChildren = React.useCallback(
    (node: T) => {
      if (node.children?.length) return true
      if (adapter.hasChildren?.(node)) return true
      if (adapter.getChildrenCount && adapter.getChildrenCount(node) > 0) return true
      // fallback: childrenCount талбар байж магадгүй
      const anyNode = node as unknown as { childrenCount?: number; hasChildren?: boolean }
      if (anyNode.hasChildren) return true
      if (typeof anyNode.childrenCount === "number" && anyNode.childrenCount > 0) return true
      return false
    },
    [adapter]
  )

  const requestChildren = React.useCallback(
    async (parentId: TId) => {
      if (childrenMap.has(parentId) || loading.has(parentId)) return
      setLoading((s) => new Set(s).add(parentId))
      try {
        const { items } = await adapter.getPage({
          cursor: null,
          pageSize,
          searchTerm,
          searchBy,
          searchMatch,
          parentId,
          extra,
        })
        setChildrenMap((m) => {
          const n = new Map(m)
          n.set(
            parentId,
            (items ?? []).map((x) => ({ ...x, label: x.label ?? (x as any).name } as T))
          )
          return n
        })
      } finally {
        setLoading((s) => {
          const n = new Set(s)
          n.delete(parentId)
          return n
        })
      }
    },
    [adapter, pageSize, searchTerm, searchBy, searchMatch, extra, childrenMap, loading]
  )

  // baseItems дээр cache-ласан children-ийг рекурсивоор “наах”
  const augmentedItems = React.useMemo<T[]>(() => {
    const attach = (nodes: T[]): T[] =>
      nodes.map((n) => {
        const kids = childrenMap.get(n.id as TId) ?? (n.children as T[] | undefined)
        return kids?.length ? ({ ...n, children: attach(kids) } as T) : n
      })
    return attach(baseItems)
  }, [baseItems, childrenMap])

  return { augmentedItems, requestChildren, hasChildren, loading }
}

"use client"

import { BaseOption, TreeOption } from "../../types/base"
import * as React from "react"

type FlatProps<TId extends string | number> = {
  options: BaseOption<TId>[]
  treable?: false
}

type TreeProps<TId extends string | number> = {
  options: TreeOption<TId>[]
  treable: true
}

type SingleArgs<TId extends string | number> = (FlatProps<TId> | TreeProps<TId>) & {
  value?: TId | null
  onChange?: (v: TId | null) => void
  multiple?: false
  isLoading?: boolean
  open?: boolean
}

type MultiArgs<TId extends string | number> = (FlatProps<TId> | TreeProps<TId>) & {
  value?: TId[] | null
  onChange?: (v: TId[] | null) => void
  multiple: true
  isLoading?: boolean
  open?: boolean
}

export function usePruneSelection<TId extends string | number>(args: SingleArgs<TId> | MultiArgs<TId>) {
  const { options, multiple, treable, value, onChange, isLoading, open } = args

  const ready = open || (!isLoading && options.length > 0)

  // options → valid id set
  const validIdSet = React.useMemo(() => {
    const ids = new Set<TId>()
    const pushFlat = (ops: BaseOption<TId>[]) => ops.forEach((o) => ids.add(o.id))
    const pushTree = (ops: TreeOption<TId>[]) => {
      const dfs = (nodes: TreeOption<TId>[]) => {
        for (const n of nodes) {
          ids.add(n.id)
          if (n.children?.length) dfs(n.children)
        }
      }
      dfs(ops)
    }
    if (treable) pushTree(options)
    else pushFlat(options)
    return ids
  }, [options, !!treable])

  React.useEffect(() => {
    if (!ready) return
    if (value == null) return

    // single
    if (!multiple) {
      if (!validIdSet.has(value)) onChange?.(null)
      return
    }

    // multiple
    const cur = Array.isArray(value) ? value : [value as TId]
    const next = cur.filter((id) => validIdSet.has(id))

    // Зөвхөн "ghost" байсан үед л өөрчилнө
    if (next.length !== cur.length) {
      onChange?.(next.length ? next : null)
    }
  }, [multiple, value, onChange, validIdSet])
}

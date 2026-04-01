"use client"

import * as React from "react"

type SingleArgs<TId extends string | number> = {
  value?: TId | null
  onChange?: (v: TId | null) => void
  multiple?: false
}
type MultiArgs<TId extends string | number> = {
  value?: TId[] | null
  onChange?: (v: TId[] | null) => void
  multiple: true
}

export function useSelectionModel<TId extends string | number>(args: SingleArgs<TId> | MultiArgs<TId>) {
  const { multiple, value, onChange } = args

  const selectedIds = React.useMemo<TId[]>(
    () => (multiple ? value ?? [] : value != null ? [value] : []),
    [multiple, value]
  )
  const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds])

  const toggle = React.useCallback(
    (id: TId) => {
      if (multiple) {
        const exists = selectedSet.has(id)
        const next = exists ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]
        onChange?.(next.length ? next : null)
      } else {
        if (value !== id) onChange?.(id)
      }
    },
    [multiple, value, onChange, selectedIds, selectedSet]
  )

  const clear = React.useCallback(() => {
    onChange?.(null)
  }, [onChange])

  const removeOne = React.useCallback(
    (id: TId) => {
      if (!multiple) return
      if (!selectedSet.has(id)) return
      const next = selectedIds.filter((x) => x !== id)
      onChange?.(next.length ? next : null)
    },
    [multiple, onChange, selectedSet]
  )

  const setSelected = React.useCallback(
    (ids: TId[]) => {
      if (multiple) {
        const unique = Array.from(new Set(ids))
        onChange?.(unique.length ? unique : null)
      } else {
        onChange?.(ids.length ? ids[0] : null)
      }
    },
    [multiple, onChange]
  )

  return { selectedIds, selectedSet, toggle, clear, removeOne, setSelected }
}

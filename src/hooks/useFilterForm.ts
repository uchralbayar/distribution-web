"use client"

import * as React from "react"
import { useDebouncedCallback } from "use-debounce"

type MaybeChecked = boolean | "indeterminate"
type Updater<T> = (prev: T) => T

export type UseFilterFormOptions<TParams> = {
  resetKeys?: (keyof TParams)[]
  debounceMs?: number
  pageKey?: keyof TParams
  emitOnMount?: boolean
}

export function useFilterForm<TParams extends Record<string, any>>(
  value: TParams,
  onChange: (params: TParams) => void,
  opts?: UseFilterFormOptions<TParams>
) {
  const {
    debounceMs = 500,
    resetKeys = [],
    pageKey = "page" as keyof TParams,
    emitOnMount = true,
  } = opts ?? {}

  const [params, setParams] = React.useState<TParams>(value)

  const valueStr = JSON.stringify(value)
  React.useEffect(() => {
    setParams(value)
  }, [valueStr])

  const emit = React.useCallback((p: TParams) => onChange(p), [onChange])
  const debouncedEmit = useDebouncedCallback(emit, debounceMs)
  const didMountRef = React.useRef(false)

  const paramsStr = JSON.stringify(params)
  React.useEffect(() => {
    if (!emitOnMount && !didMountRef.current) {
      didMountRef.current = true
      return
    }
    if (paramsStr !== valueStr) {
      debouncedEmit(params)
    }
    return () => debouncedEmit.cancel()
  }, [paramsStr, valueStr, debouncedEmit, emitOnMount])

  const maybeResetPage = (prev: TParams, changed: (keyof TParams)[]) => {
    const should = changed.some((k) => resetKeys.includes(k)) && pageKey in prev
    return should ? { [pageKey as string]: 1 } : null
  }

  const setField = React.useCallback(
    <K extends keyof TParams>(key: K, value: TParams[K] | null | undefined | MaybeChecked) => {
      setParams((prev) => {
        let normalized: any = value
        if (normalized === "indeterminate") normalized = false
        if (normalized === null) normalized = undefined
        if ((prev as any)[key as string] === normalized) return prev
        return {
          ...(prev as Record<string, any>),
          [key as string]: normalized,
          ...((maybeResetPage(prev, [key]) as any) ?? {}),
        } as TParams
      })
    },
    [resetKeys, pageKey]
  )

  const setMany = React.useCallback(
    (patch: Partial<TParams>) => {
      setParams((prev) => {
        const keys = Object.keys(patch) as (keyof TParams)[]
        if (keys.every((k) => (prev as any)[k] === (patch as any)[k])) return prev
        return {
          ...prev,
          ...patch,
          ...((maybeResetPage(prev, keys) as any) ?? {}),
        } as TParams
      })
    },
    [resetKeys, pageKey]
  )

  const update = React.useCallback((u: Updater<TParams>) => {
    setParams((prev) => {
      const next = u(prev)
      if (next === prev) return prev
      return next
    })
  }, [])

  const bind = React.useCallback(
    <K extends keyof TParams>(key: K) => ({
      value: params[key] as any,
      onChange: (v: any) => setField(key, v),
    }),
    [params, setField]
  )

  return { params, setParams, setField, setMany, update, bind }
}

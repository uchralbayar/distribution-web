"use client"

import * as React from "react"

export function useInternalState<T>(
  value?: T,
  defaultValue?: T,
  onChange?: ((value: T) => void) | ((value: T | undefined) => void)
) {
  const [inner, setInner] = React.useState<T | undefined>(defaultValue)
  const controlled = value !== undefined
  const state = controlled ? value : inner

  const setState = React.useCallback<React.Dispatch<React.SetStateAction<T | undefined>>>(
    (next) => {
      const resolved =
        typeof next === "function" ? (next as (p: T | undefined) => T | undefined)(state) : next

      if (controlled) {
        ;(onChange as any)?.(resolved)
      } else {
        setInner(resolved)
        onChange?.(resolved as any)
      }
    },
    [controlled, state, onChange]
  )

  return [state, setState] as const
}

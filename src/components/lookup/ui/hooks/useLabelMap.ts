"use client"

import * as React from "react"

export function useLabelMap<TId extends string | number>(options: { id: TId; label: string }[]) {
  return React.useMemo(() => new Map(options.map((o) => [o.id, o.label] as const)), [options])
}

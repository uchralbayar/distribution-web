"use client"

import type { BaseOption, LookupAdapter } from "../types/base"
import * as React from "react"

type Args<TId extends string | number, T extends BaseOption<TId>> = {
  open?: boolean // <- одоо шийдвэрлэхэд ашиглахгүй, зөвхөн API нийцүүлэх гэж үлдээнэ
  adapter: LookupAdapter<T, TId>
  selectedIds: TId[]
  extra?: Record<string, unknown>
  depKey?: string
}

export function usePrefetchSelectedOptions<TId extends string | number, T extends BaseOption<TId>>({
  // open,  // <- ашиглахгүй
  adapter,
  selectedIds,
  extra,
  depKey,
}: Args<TId, T>) {
  const [prefetched, setPrefetched] = React.useState<T[]>([])

  // stable key for request de-dupe
  const idsKey = React.useMemo(() => (selectedIds.length ? selectedIds.join("|") : ""), [selectedIds])

  React.useEffect(() => {
    let cancelled = false
    // Сонгогдсон id байхгүй бол state-ээ цэвэрлээд дуусгана
    if (!idsKey) {
      setPrefetched([])
      return
    }

    // getByIds байхгүй (эсвэл алгасах) тохиолдолд хамгаалалт
    if (typeof adapter.getByIds !== "function") return
    ;(async () => {
      try {
        const items = (await adapter.getByIds?.(selectedIds, extra)) ?? []
        if (!cancelled) setPrefetched(items)
      } catch {
        if (!cancelled) setPrefetched([])
      }
    })()

    return () => {
      cancelled = true
    }
    // depKey өөрчлөгдөхөд мөн дахин ажиллуулна
  }, [idsKey, depKey, adapter, extra, selectedIds])

  return { prefetched }
}

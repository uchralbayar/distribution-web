"use client"

import * as React from "react"

export type LoadMoreMode = "auto" | "button"

type Args = {
  isFetchingNextPage: boolean
  itemsLength: number
  queryKey: string
}

export function useLoadMoreMode({ isFetchingNextPage, itemsLength, queryKey }: Args) {
  const [mode, setMode] = React.useState<LoadMoreMode>("auto")
  const [loadCount, setLoadCount] = React.useState(0)

  // isFetchingNextPage true->false болсон мөчид "нэг удаа auto-load хийлээ" гэж тоолно
  const wasFetching = React.useRef(false)
  React.useEffect(() => {
    if (wasFetching.current && !isFetchingNextPage) {
      setLoadCount((n) => n + 1)
    }
    wasFetching.current = isFetchingNextPage
  }, [isFetchingNextPage])

  // Энгийн heuristic: 3 удаа auto-load ИЛҮҮ эсвэл 100+ мөр харуулсан бол button горим руу
  React.useEffect(() => {
    if (mode === "auto" && (loadCount >= 3 || itemsLength >= 100)) {
      setMode("button")
    }
  }, [mode, loadCount, itemsLength])

  // Хайлтын түлхүүр солигдоход reset
  React.useEffect(() => {
    setMode("auto")
    setLoadCount(0)
    wasFetching.current = false
  }, [queryKey])

  return mode
}

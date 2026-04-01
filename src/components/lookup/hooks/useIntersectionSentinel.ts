"use client"

import * as React from "react"

export function useIntersectionSentinel(onIntersect: () => void) {
  const [sentinel, setSentinel] = React.useState<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!sentinel) return
    const io = new IntersectionObserver((entries) => {
      const e = entries[0]
      if (e.isIntersecting) onIntersect()
    })
    io.observe(sentinel)
    return () => io.disconnect()
  }, [sentinel, onIntersect])

  return { setLoadMoreRef: setSentinel }
}

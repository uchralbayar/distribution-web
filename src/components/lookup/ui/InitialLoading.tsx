import { Skeleton } from "@/components/ui/skeleton"
import React from "react"

export function InitialLoading({ rowCount }: { rowCount: number }) {
  return (
    <div className="space-y-2 p-2">
      {Array.from({ length: rowCount }).map((_, i) => (
        <Skeleton key={i} className="h-5 w-full" />
      ))}
    </div>
  )
}

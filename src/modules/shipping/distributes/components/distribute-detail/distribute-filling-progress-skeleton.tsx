import { Skeleton } from "@/components/ui/skeleton"
import React from "react"

export const DistributeFillingProgressSkeleton = () => {
  return (
    <div className="grid grid-cols-4 space-x-8">
      <div className="col-span-1 space-y-2">
        <Skeleton className="h-5" />
        <Skeleton className="h-8" />
      </div>
      <div className="col-span-2 space-y-2">
        <Skeleton className="h-5" />
        <Skeleton className="h-8" />
      </div>
      <div className="col-span-1 space-y-2">
        <Skeleton className="h-5" />
        <Skeleton className="h-8" />
      </div>
    </div>
  )
}

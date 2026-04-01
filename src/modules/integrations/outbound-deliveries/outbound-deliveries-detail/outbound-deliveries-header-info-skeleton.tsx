import { Skeleton } from "@/components/ui/skeleton"
import React from "react"

export const OutboundDeliveriesHeaderInfoSkeleton = () => {
  return (
    <div className="grid grid-cols-4 space-x-8">
      <div className="space-y-2">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-8" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-8" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-8" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-8" />
      </div>
    </div>
  )
}

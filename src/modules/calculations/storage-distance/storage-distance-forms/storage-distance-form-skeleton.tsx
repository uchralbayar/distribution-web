import { Skeleton } from "@/components/ui/skeleton"

export default function StorageDistanceFormSkeleton() {
  return (
    <div className="space-y-8">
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

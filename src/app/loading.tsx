import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="flex items-center gap-4">
        <Loader2 className="h-14 w-14 animate-spin text-muted-foreground" />
        <p className="text-2xl text-muted-foreground">Тавтай морилно уу...</p>
      </div>
    </div>
  )
}

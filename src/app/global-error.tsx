"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body className="mx-auto flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl">Something went wrong!</h1>
          <p className="w-[400px] p-4 italic text-red-400">{error.message}</p>
          <div className="flex items-center justify-end">
            <Button onClick={() => reset()}>Try again</Button>
          </div>
        </div>
      </body>
    </html>
  )
}

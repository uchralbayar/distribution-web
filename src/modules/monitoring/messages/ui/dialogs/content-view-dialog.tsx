import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import React, { useMemo } from "react"

type Props = {
  content: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}

export function ContentViewDialog(props: Props) {
  const { content, open, onOpenChange, children } = props

  const formattedContent = useMemo(() => {
    try {
      const first = JSON.parse(content)

      if (typeof first === "string") {
        try {
          const second = JSON.parse(first)
          return JSON.stringify(second, null, 2)
        } catch {
          return first
        }
      }

      return JSON.stringify(first, null, 2)
    } catch {
      return content
    }
  }, [content])

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent className="max-w-3xl">
        <AlertDialogHeader>
          <AlertDialogTitle>Content preview</AlertDialogTitle>
        </AlertDialogHeader>
        <ScrollArea className="mt-2 max-h-[70vh] rounded-md border p-3">
          <pre className="whitespace-pre-wrap break-all font-mono text-xs">{formattedContent}</pre>
        </ScrollArea>
        <AlertDialogFooter>
          <AlertDialogCancel>Хаах</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

import { useRestoreEmployee } from "../../../hooks/useRestoreEmployee"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { RestoreDialog } from "@/shared/dialogs/restore-dialog"
import React, { useEffect } from "react"

type Props = {
  id: string
  text: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onRestored?: () => void
  children?: React.ReactNode
}

export function RestoreEmployeeDialog(props: Props) {
  const { id, text, open, onOpenChange, onPendingChange, onRestored, children } = props
  const { isPending, mutateAsync } = useRestoreEmployee(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onRestored?.()
      toast({
        title: "Амжилттай",
        description: "Амжилттай сэргээлээ",
      })
    } catch (error) {
      ErrorToast(error)
    }
  }

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <RestoreDialog open={open} onOpenChange={onOpenChange} highlight={text} onAction={handleSubmit}>
      {children}
    </RestoreDialog>
  )
}

import { useDeleteDistribute } from "../../../hooks/useDeleteDistribute"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { DeleteDialog } from "@/shared/dialogs/delete-dialog"
import React, { useEffect } from "react"

type Props = {
  id: string
  text: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onDeleted?: () => void
  children?: React.ReactNode
}

export function DeleteDistributeDialog(props: Props) {
  const { id, text, open, onOpenChange, onPendingChange, onDeleted, children } = props
  const { isPending, mutateAsync } = useDeleteDistribute(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onDeleted?.()
      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })
    } catch (error) {
      ErrorToast(error)
    }
  }

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <DeleteDialog open={open} onOpenChange={onOpenChange} highlight={text} onAction={handleSubmit}>
      {children}
    </DeleteDialog>
  )
}

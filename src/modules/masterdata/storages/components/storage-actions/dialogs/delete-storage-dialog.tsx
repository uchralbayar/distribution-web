import { useDeleteStorage } from "../../../hooks/useDeleteStorage"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { DeleteDialog } from "@/shared/dialogs/delete-dialog"
import React, { useEffect } from "react"

type Props = {
  id: string
  text: string
  onPendingChange?: (pending: boolean) => void
  onDeleted?: () => void
  children?: React.ReactNode
}

export function DeleteStorageDialog(props: Props) {
  const { id, text, onPendingChange, onDeleted, children } = props
  const { isPending, mutateAsync } = useDeleteStorage(id)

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
    <DeleteDialog highlight={text} onAction={handleSubmit}>
      {children}
    </DeleteDialog>
  )
}

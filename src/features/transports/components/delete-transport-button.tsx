import { useDeleteTransport } from "../hooks/useDeleteTransport"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { DeleteDialog } from "@/features/infos/common/dialogs/delete-dialog"
import { DeleteIconButton } from "@/features/infos/common/icon-buttons/delete-icon-button"
import React from "react"

interface IProps {
  transportId: string
  boldText: string
  isDeleted: boolean
  onDeleted?: () => void
}

export const DeleteTransportButton: React.FC<IProps> = ({
  transportId,
  boldText,
  isDeleted,
  onDeleted,
}) => {
  const { isPending, mutateAsync } = useDeleteTransport(transportId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      if (onDeleted) onDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <DeleteDialog text={boldText} onAction={handleSubmit}>
      <DeleteIconButton isPending={isPending} isDeleted={isDeleted} />
    </DeleteDialog>
  )
}

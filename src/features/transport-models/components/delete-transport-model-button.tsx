import { useDeleteTransportModel } from "../hooks/useDeleteTransportModel"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { DeleteDialog } from "@/features/infos/common/dialogs/delete-dialog"
import { DeleteIconButton } from "@/features/infos/common/icon-buttons/delete-icon-button"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  transportModelId: string
  boldText: string
  isDeleted: boolean
  onDeleted: () => void
}

const DeleteTransportModelButton: React.FC<IProps> = ({
  transportModelId,
  boldText,
  isDeleted,
  onDeleted,
}) => {
  const { isPending, mutateAsync } = useDeleteTransportModel(transportModelId)
  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isPending) {
    return <Loader2 className="h-5 w-5 animate-spin hover:text-red-700" />
  }

  return (
    <DeleteDialog text={boldText} onAction={handleSubmit}>
      <DeleteIconButton isPending={isPending} isDeleted={isDeleted} />
    </DeleteDialog>
  )
}

export default DeleteTransportModelButton

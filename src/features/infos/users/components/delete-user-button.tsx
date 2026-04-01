import { DeleteDialog } from "../../common/dialogs/delete-dialog"
import { DeleteIconButton } from "../../common/icon-buttons/delete-icon-button"
import { useDeleteUser } from "../hooks/useDeleteUser"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import React from "react"

interface IProps {
  userId: string
  boldText: string
  isDeleted: boolean
  onDeleted?: () => void
}

export const DeleteUserButton: React.FC<IProps> = ({ userId, boldText, isDeleted, onDeleted }) => {
  const { isPending, mutateAsync } = useDeleteUser(userId)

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

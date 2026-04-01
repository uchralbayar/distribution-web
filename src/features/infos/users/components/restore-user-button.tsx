import { RestoreIconButton } from "../../common/icon-buttons/restore-icon-button"
import { useRestoreUser } from "../hooks/useRestoreUser"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import React from "react"

interface IProps {
  userId: string
  isDeleted: boolean
  onRestored?: () => void
}

export const RestoreUserButton: React.FC<IProps> = ({ userId, isDeleted, onRestored }) => {
  const { isPending, mutateAsync } = useRestoreUser(userId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай сэргээгдлээ",
      })

      if (onRestored) onRestored()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return <RestoreIconButton isPending={isPending} isDeleted={isDeleted} onClick={handleSubmit} />
}

import { useRestoreOrder } from "../../../hooks/useRestoreOrder"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { RestoreDialog } from "@/features/infos/common/dialogs/restore-dialog"
import { RestoreIconButton } from "@/features/infos/common/icon-buttons/restore-icon-button"
import React from "react"

interface IProps {
  orderId: string
  boldText: string
  onRestored?: () => void
}

const RestoreOrderDialog: React.FC<IProps> = ({ orderId, boldText, onRestored }) => {
  const { isRestoring, restoreAsync } = useRestoreOrder(orderId)

  async function handleSubmit() {
    try {
      await restoreAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай сэргээлээ",
      })

      if (onRestored) onRestored()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <RestoreDialog text={boldText} onAction={handleSubmit}>
      <RestoreIconButton isPending={isRestoring} isDeleted={true} />
    </RestoreDialog>
  )
}

export default RestoreOrderDialog

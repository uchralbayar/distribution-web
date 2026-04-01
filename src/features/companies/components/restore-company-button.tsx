import { useRestoreCompany } from "../hooks/useRestoreCompany"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { RestoreIconButton } from "@/features/infos/common/icon-buttons/restore-icon-button"
import React from "react"

interface IProps {
  companyId: string
  isDeleted: boolean
  onRestored?: () => void
}

export const RestoreCompanyButton: React.FC<IProps> = ({ companyId, isDeleted, onRestored }) => {
  const { isPending, mutateAsync } = useRestoreCompany(companyId)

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

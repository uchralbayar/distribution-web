import { EditIconButton } from "../../common/icon-buttons/edit-icon-button"
import { useUpdateUser } from "../hooks/useUpdateUser"
import { EditUserForm } from "./forms/edit-user-form"
import { UserFormData } from "./forms/user-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import SaveButton from "@/features/infos/common/buttons/save-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  userId: string
  isDeleted: boolean
  onUpdated?: () => void
}

export const EditUserButton: React.FC<IProps> = ({ userId, isDeleted, onUpdated }) => {
  const { isPending, mutateAsync } = useUpdateUser(userId)
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: UserFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      if (onUpdated) onUpdated()
    } catch (error) {
      ErrorToast(error, ["Name", "Email", "EmployeeId", "Roles"])
    }
  }

  return (
    <>
      <EditIconButton isPending={isPending} isDeleted={isDeleted} onClick={() => setOpen(true)} />
      <FormSheet
        title="Хэрэглэгч засварлах"
        description="Энд хэрэглэгчийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="UserForm" isPending={isPending} />}
      >
        <EditUserForm id="UserForm" userId={userId} isPending={isPending} onSubmit={handleSubmit} />
      </FormSheet>
    </>
  )
}

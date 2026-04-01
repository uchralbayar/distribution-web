import { useCreateUser } from "../hooks/useCreateUser"
import UserForm from "./forms/user-form"
import { UserFormData } from "./forms/user-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import CreateButton from "@/features/infos/common/buttons/create-button"
import SaveButton from "@/features/infos/common/buttons/save-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  onCreated: () => void
}

export const CreateUserButton: React.FC<IProps> = ({ onCreated }) => {
  const { isPending, mutateAsync } = useCreateUser()
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: UserFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      onCreated()
    } catch (error) {
      ErrorToast(error, ["Name", "Email", "EmployeeId", "Roles"])
    }
  }

  return (
    <>
      <CreateButton text="Шинэ хэрэглэгч бүртгэх" isPending={isPending} onClick={() => setOpen(true)} />
      <FormSheet
        title="Шинэ хэрэглэгч бүртгэх"
        description="Энд шинэ хэрэглэгчийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="UserForm" isPending={isPending} />}
      >
        <UserForm id="UserForm" isPending={isPending} onSubmit={handleSubmit} autoFocus />
      </FormSheet>
    </>
  )
}

"use client"

import { useCreateTransportModel } from "../hooks/useCreateTransportModel"
import TransportModelForm from "./forms/transport-form"
import { TransportModelFormData } from "./forms/transport-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import CreateButton from "@/features/infos/common/buttons/create-button"
import SaveButton from "@/features/infos/common/buttons/save-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  onCreated: () => void
}

const CreateTransportModelButton: React.FC<IProps> = ({ onCreated }) => {
  const { isPending, mutateAsync } = useCreateTransportModel()
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: TransportModelFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      onCreated()
    } catch (error) {
      ErrorToast(error, ["Name", "Description"])
    }
  }

  return (
    <>
      <CreateButton
        text="Шинэ тээврийн хэрэгслийн төрөл бүртгэх"
        isPending={isPending}
        onClick={() => setOpen(true)}
      />
      <FormSheet
        title="Шинэ тээврийн хэрэгслийн төрөл бүртгэх"
        description="Энд шинэ тээврийн хэрэгслийн төрлийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="TransportModelForm" isPending={isPending} />}
      >
        <TransportModelForm
          id="TransportModelForm"
          isPending={isPending}
          onSubmit={handleSubmit}
          autoFocus
        />
      </FormSheet>
    </>
  )
}

export default CreateTransportModelButton

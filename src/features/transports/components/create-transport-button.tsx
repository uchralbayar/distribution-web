"use client"

import { useCreateTransport } from "../hooks/useCreateTransport"
import TransportForm from "./forms/transport-form"
import { TransportFormData } from "./forms/transport-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import CreateButton from "@/features/infos/common/buttons/create-button"
import SaveButton from "@/features/infos/common/buttons/save-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  onCreated: () => void
}

export const CreateTransportButton: React.FC<IProps> = ({ onCreated }) => {
  const { isPending, mutateAsync } = useCreateTransport()
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: TransportFormData) {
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
      <CreateButton
        text="Шинэ тээврийн хэрэгсэл бүртгэх"
        isPending={isPending}
        onClick={() => setOpen(true)}
      />
      <FormSheet
        title="Шинэ тээврийн хэрэгсэл бүртгэх"
        description="Энд тээврийн хэрэгсэлийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="TransportForm" isPending={isPending} />}
      >
        <TransportForm id="TransportForm" isPending={isPending} onSubmit={handleSubmit} autoFocus />
      </FormSheet>
    </>
  )
}

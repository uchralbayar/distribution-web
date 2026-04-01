"use client"

import { useCreateCompany } from "../hooks/useCreateCompany"
import CompanyForm from "./forms/company-form"
import { CompanyFormData } from "./forms/company-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import CreateButton from "@/features/infos/common/buttons/create-button"
import SaveButton from "@/features/infos/common/buttons/save-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  onCreated: () => void
}

const NewCompanyButton: React.FC<IProps> = ({ onCreated }) => {
  const { isPending, mutateAsync } = useCreateCompany()
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: CompanyFormData) {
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
      <CreateButton text="Шинэ компани бүртгэх" isPending={isPending} onClick={() => setOpen(true)} />
      <FormSheet
        title="Шинэ компани бүртгэх"
        description="Энд шинэ компанийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="CompanyForm" isPending={isPending} />}
      >
        <CompanyForm id="CompanyForm" isPending={isPending} onSubmit={handleSubmit} autoFocus />
      </FormSheet>
    </>
  )
}

export default NewCompanyButton

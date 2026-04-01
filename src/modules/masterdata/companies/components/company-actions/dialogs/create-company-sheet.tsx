import { useCreateCompany } from "../../../hooks/useCreateCompany"
import { CompanyForm } from "../../company-form"
import { CompanyFormData } from "../../company-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect } from "react"

type Props = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSaved?: () => void
  children?: React.ReactNode
}

export function CreateCompanySheet({ open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending, mutate } = useCreateCompany()

  async function handleSubmit(data: CompanyFormData) {
    mutate(data, {
      onSuccess: () => {
        onSaved?.()
        toast({ title: "Амжилттай", description: "Амжилттай хадгаллаа" })
      },
      onError: (err) => ErrorToast(err),
    })
  }

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title="Шинэ компани үүсгэх"
      description="Энд шинэ компанийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      form={<CompanyForm isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="CompanyForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

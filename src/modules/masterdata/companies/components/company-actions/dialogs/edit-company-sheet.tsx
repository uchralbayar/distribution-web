import { useUpdateCompany } from "../../../hooks/useUpdateCompany"
import { EditCompanyForm } from "../../company-form"
import { CompanyFormData } from "../../company-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect } from "react"

type Props = {
  id: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSaved?: () => void
  children?: React.ReactNode
}

export function EditCompanySheet({ id, open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending, mutate } = useUpdateCompany(id)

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
      title="Компани засварлах"
      description="Энд компанийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      form={<EditCompanyForm companyId={id} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="CompanyForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

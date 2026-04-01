import { useCreateCustomer } from "../../../hooks/useCreateCustomer"
import { CustomerForm } from "../../customer-form/form"
import { CustomerFormData } from "../../customer-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect, useState } from "react"

type Props = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSaved?: () => void
  children?: React.ReactNode
}

export function CreateCustomerSheet({ open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending, mutate } = useCreateCustomer()
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: CustomerFormData) {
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
      title="Шинэ харилцагч үүсгэх"
      description="Энд шинэ харилцагчийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<CustomerForm id="CustomerForm" container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="CustomerForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

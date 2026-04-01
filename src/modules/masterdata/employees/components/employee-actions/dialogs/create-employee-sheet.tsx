import { useCreateEmployee } from "../../../hooks/useCreateEmployee"
import { EmployeeForm } from "../../employee-form"
import { EmployeeFormData } from "../../employee-form/schema"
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

export function CreateEmployeeSheet(props: Props) {
  const { open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useCreateEmployee()
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: EmployeeFormData) {
    try {
      await mutateAsync(data)
      onSaved?.()
      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })
    } catch (error) {
      ErrorToast(error)
    }
  }

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title="Шинэ ажилтан үүсгэх"
      description="Энд шинэ ажилтаны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <EmployeeForm
          id="EmployeeForm"
          container={container}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      }
      footer={<SaveButton form="EmployeeForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

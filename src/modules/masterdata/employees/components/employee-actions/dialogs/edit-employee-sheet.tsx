import { useUpdateEmployee } from "../../../hooks/useUpdateEmployee"
import { EditEmployeeForm } from "../../employee-form"
import { EmployeeFormData } from "../../employee-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useEffect, useState } from "react"

type Props = {
  id: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSaved?: () => void
  children?: React.ReactNode
}

export function EditEmployeeSheet(props: Props) {
  const { id, open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useUpdateEmployee(id)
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
      title="Ажилтан засварлах"
      description="Энд ажилтаны мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <EditEmployeeForm
          id="EditEmployeeForm"
          employeeId={id}
          container={container}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      }
      footer={<SaveButton form="EditEmployeeForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

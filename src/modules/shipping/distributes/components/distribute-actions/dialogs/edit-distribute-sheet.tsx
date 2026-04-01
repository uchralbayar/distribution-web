import { useUpdateDistribute } from "../../../hooks/useUpdateDistribute"
import { EditDistributeForm } from "../../distribute-form"
import { DistributeFormData } from "../../distribute-form/schema"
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

export function EditDistributeSheet({ id, open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending, mutateAsync } = useUpdateDistribute(id)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: DistributeFormData) {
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
      title="Түгээлт засварлах"
      description="Энд түгээлтийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <EditDistributeForm
          id="EditDistributeForm"
          distributeId={id}
          container={container}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      }
      footer={<SaveButton form="EditDistributeForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

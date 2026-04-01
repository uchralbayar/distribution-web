import { useCreateDistribute } from "../../../hooks/useCreateDistribute"
import { DistributeForm } from "../../distribute-form"
import { DistributeFormData } from "../../distribute-form/schema"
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

export function CreateDistributeSheet({ open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending, mutateAsync } = useCreateDistribute()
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
      title="Шинэ түгээлт үүсгэх"
      description="Энд шинэ түгээлтийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={<DistributeForm container={container} isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="DistributeForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

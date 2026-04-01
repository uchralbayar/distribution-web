import { useCreateStorage } from "../../../hooks/useCreateStorage"
import { StorageForm } from "../../storage-form"
import { StorageFormData } from "../../storage-form/schema"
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

export function CreateStorageSheet(props: Props) {
  const { open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useCreateStorage()
  const [container, setContainer] = useState<HTMLElement | null>(null)

  async function handleSubmit(data: StorageFormData) {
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
      title="Шинэ байршил үүсгэх"
      description="Энд шинэ байршлын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <StorageForm id="StorageForm" container={container} isPending={isPending} onSubmit={handleSubmit} />
      }
      footer={<SaveButton form="StorageForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

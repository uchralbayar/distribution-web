import { useUpdateStorage } from "../../../hooks/useUpdateStorage"
import { EditStorageForm } from "../../storage-form"
import { StorageFormData } from "../../storage-form/schema"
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

export function EditStorageSheet(props: Props) {
  const { id, open, onOpenChange, onPendingChange, onSaved, children } = props
  const { isPending, mutateAsync } = useUpdateStorage(id)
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
      title="Байршил засварлах"
      description="Энд байршлын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        <EditStorageForm
          id="StorageForm"
          storageId={id}
          container={container}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      }
      footer={<SaveButton form="StorageForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

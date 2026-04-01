import { EditBarcodeForm } from "@/modules/masterdata/barcodes/components/edit-barcode-form"
import { BarcodeFormData } from "@/features/barcodes/barcode-forms/barcode-form-schema"
import { useUpdateBarcode } from "@/modules/masterdata/barcodes/hooks/useUpdateBarcode"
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

export function EditBarcodeSheet({ id, open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending: isUpdating, mutateAsync: updateAsync } = useUpdateBarcode(id)

  async function handleSubmit(formData: BarcodeFormData) {
    try {
      await updateAsync({
        name: formData.name,
        productId: formData.productId,
        quantity: Number(formData.quantity),
      })
      onSaved?.()
      toast({ title: "Амжилттай", description: "Амжилттай хадгаллаа" })
    } catch (error) {
      ErrorToast(error)
    }
  }

  useEffect(() => onPendingChange?.(isUpdating), [isUpdating])

  return (
    <SheetForm
      title="Баркод засварлах"
      description="Энд баркодын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      form={<EditBarcodeForm barcodeId={id} isPending={isUpdating} onSubmit={handleSubmit} />}
      footer={<SaveButton form="BarcodeForm" isPending={isUpdating} />}
    >
      {children}
    </SheetForm>
  )
}

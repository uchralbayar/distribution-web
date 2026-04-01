import BarcodeForm from "@/features/barcodes/barcode-forms/barcode-form"
import { BarcodeFormData } from "@/features/barcodes/barcode-forms/barcode-form-schema"
import { useCreateBarcode } from "@/modules/masterdata/barcodes/hooks/useCreateBarcode"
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

export function CreateBarcodeSheet({ open, onOpenChange, onPendingChange, onSaved, children }: Props) {
  const { isPending, mutateAsync } = useCreateBarcode()

  async function handleSubmit(data: BarcodeFormData) {
    try {
      await mutateAsync({
        barcode: data.barcode,
        name: data.name,
        productId: data.productId,
        quantity: Number(data.quantity),
      })

      onSaved?.()
      toast({ title: "Амжилттай", description: "Амжилттай хадгаллаа" })
    } catch (error) {
      ErrorToast(error)
    }
  }

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title="Шинэ баркод үүсгэх"
      description="Энд шинэ баркодын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
      open={open}
      onOpenChange={onOpenChange}
      form={<BarcodeForm isPending={isPending} onSubmit={handleSubmit} />}
      footer={<SaveButton form="BarcodeForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

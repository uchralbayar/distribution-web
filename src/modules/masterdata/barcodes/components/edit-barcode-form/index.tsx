import BarcodeForm from "@/features/barcodes/barcode-forms/barcode-form"
import BarcodeFormSkeleton from "@/features/barcodes/barcode-forms/barcode-form-skeleton"
import { useGetBarcodeById } from "../../hooks/useGetBarcodeById"
import { BarcodeFormData } from "@/features/barcodes/barcode-forms/barcode-form-schema"

type Props = {
  barcodeId: string
  isPending?: boolean
  onSubmit?: (data: BarcodeFormData) => void
}

export function EditBarcodeForm({ barcodeId, isPending, onSubmit }: Props) {
  const { data, isLoading, error } = useGetBarcodeById(barcodeId)

  if (isLoading) return <BarcodeFormSkeleton />
  if (error) return <div>Error: {String((error as any)?.message ?? error)}</div>

  return (
    <BarcodeForm
      data={{
        barcode: data!.id,
        name: data!.name,
        productId: data!.productId,
        quantity: data!.quantity.toString(),
      }}
      isPending={!!isPending}
      onSubmit={(d) => onSubmit?.(d)}
    />
  )
}


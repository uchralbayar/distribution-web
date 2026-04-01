import useAddRefundItem from "../../hooks/useAddRefundItem"
import { IAddRefundItemRequest } from "../../types/Requests/IAddRefundItemRequest"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import BarcodeFilterButton from "@/features/products/barcode-filter/barcode-filter-button"
import { BarcodeFilterResponse } from "@/features/products/barcode-filter/barcode-filter-schema"
import { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  refundId: string
  onAdding: (isLoading: boolean) => void
  onItemAdded: () => void
}

const AddRefundItemForm: React.FC<IProps> = ({ refundId, onAdding, onItemAdded }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<IAddRefundItemRequest>()
  const { isCreating, mutateAsync } = useAddRefundItem(refundId)
  const [barcode, setBarcode] = useState<BarcodeFilterResponse>()

  const onSubmit: SubmitHandler<IAddRefundItemRequest> = async (data) => {
    try {
      onAdding(true)
      await mutateAsync({
        barcode: barcode?.id!,
        quantity: data.quantity,
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemAdded()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onAdding(false)
    }
  }

  return (
    <form id="AddRefundItemForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="barcode" className="text-right">
            Баркод
          </Label>
          <div className="col-span-3 w-full items-center">
            <BarcodeFilterButton
              onItemAddedResponse={(barcode) => {
                setBarcode(barcode)
              }}
            />
          </div>
          {errors.barcode && <p className="pl-3 pt-2 text-xs text-red-400">{errors.barcode?.message}</p>}
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="quantity" className="text-right">
            Тоо ширхэг
          </Label>
          <Input type="number" className="col-span-3" {...register("quantity")} disabled={isCreating} />
        </div>
      </div>
    </form>
  )
}

export default AddRefundItemForm

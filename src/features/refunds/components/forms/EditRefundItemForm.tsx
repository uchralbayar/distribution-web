import useGetRefundItemById from "../../hooks/useGetRefundItemById"
import useUpdateRefundItem from "../../hooks/useUpdateRefundItem"
import { IUpdateRefundItemRequest } from "../../types/Requests/IUpdateRefundItemRequest"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import DivisionSelect from "@/features/divisions/components/DivisionSelect"
import BarcodeFilterButton from "@/features/products/barcode-filter/barcode-filter-button"
import { BarcodeFilterResponse } from "@/features/products/barcode-filter/barcode-filter-schema"
import React, { useState } from "react"
import { SubmitHandler, useForm, Controller } from "react-hook-form"

interface IProps {
  refundId: string
  itemId: string
  onUpdating: (isLoading: boolean) => void
  onItemUpdated: () => void
}
const EditRefundItemForm: React.FC<IProps> = ({ refundId: orderId, itemId, onUpdating, onItemUpdated }) => {
  const { handleSubmit, control, register } = useForm<IUpdateRefundItemRequest>()
  const { item, isLoading, error } = useGetRefundItemById(orderId, itemId)
  const { isUpdating, mutateAsync } = useUpdateRefundItem(orderId, itemId)
  const [barcode, SetBarcode] = useState<BarcodeFilterResponse>()

  const onSubmit: SubmitHandler<IUpdateRefundItemRequest> = async (data) => {
    try {
      onUpdating(true)

      await mutateAsync({
        barcode: barcode?.id ?? item?.barcode!,
        quantity: data.quantity,
        warehouseId: data.warehouseId,
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onUpdating(false)
    }
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <form id="EditRefundItemForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="barcode" className="text-right">
            Баркод
          </Label>
          <div className="col-span-3 w-full items-center">
            <BarcodeFilterButton
              onItemAddedResponse={(barcode) => {
                SetBarcode(barcode)
              }}
              name={item?.product?.name}
            />
          </div>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="quantity" className="text-right">
            Буцаасан тоо
          </Label>
          <Input
            className="col-span-3"
            type="number"
            {...register("quantity")}
            defaultValue={item?.quantity}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="warehouseId" className="text-right">
            Хаашаа
          </Label>
          <Controller
            name="warehouseId"
            control={control}
            defaultValue={item?.toDivision?.id}
            render={({ field }) => (
              <DivisionSelect
                value={field.value}
                name={field.name}
                onChange={field.onChange}
                disabled={isUpdating}
                className="col-span-3 max-h-80 overflow-auto"
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default EditRefundItemForm

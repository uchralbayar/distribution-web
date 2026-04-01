import useChangeWarehouse from "../../hooks/useChangeWarehouse"
import useGetRefundItemById from "../../hooks/useGetRefundItemById"
import { IUpdateRefundItemRequest } from "../../types/Requests/IUpdateRefundItemRequest"
import ErrorToast from "@/components/error-toast"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import DivisionSelect from "@/features/divisions/components/DivisionSelect"
import React from "react"
import { SubmitHandler, useForm, Controller } from "react-hook-form"

interface IProps {
  refundId: string
  itemId: string
  onUpdating: (isLoading: boolean) => void
  onItemUpdated: () => void
}
const ChangeWarehouseForm: React.FC<IProps> = ({ refundId, itemId, onUpdating, onItemUpdated }) => {
  const { handleSubmit, control, register } = useForm<IUpdateRefundItemRequest>()
  const { isUpdating, mutateAsync } = useChangeWarehouse(refundId, itemId)
  const { item, isLoading, error } = useGetRefundItemById(refundId, itemId)

  const onSubmit: SubmitHandler<IUpdateRefundItemRequest> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync(data.warehouseId)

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
    <form id="RefundItemToWarehouseForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="warehouseId" className="text-right">
            Хаашаа
          </Label>
          <Controller
            name="warehouseId"
            control={control}
            rules={{ required: true }}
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

export default ChangeWarehouseForm

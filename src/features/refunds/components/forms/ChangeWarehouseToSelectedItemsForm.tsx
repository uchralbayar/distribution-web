import useChangeWarehouseToSelectedItems from "../../hooks/useChangeWarehouseToSelectedItems"
import { IUpdateRefundItemRequest } from "../../types/Requests/IUpdateRefundItemRequest"
import ErrorToast from "@/components/error-toast"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import DivisionSelect from "@/features/divisions/components/DivisionSelect"
import React from "react"
import { SubmitHandler, useForm, Controller } from "react-hook-form"

interface IProps {
  refundId: string
  selectedIds: string[]
  onUpdating: (isLoading: boolean) => void
  onDataChanged: () => void
}
const ChangeWarehouseToSelectedItemsForm: React.FC<IProps> = ({
  refundId,
  selectedIds,
  onUpdating,
  onDataChanged,
}) => {
  const { handleSubmit, control, register } = useForm<IUpdateRefundItemRequest>()
  const { isPending: isLoading, mutateAsync } = useChangeWarehouseToSelectedItems(refundId, selectedIds)

  const onSubmit: SubmitHandler<IUpdateRefundItemRequest> = async (data) => {
    try {
      onUpdating(true)
      mutateAsync(data.warehouseId)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onDataChanged()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onUpdating(false)
    }
  }

  return (
    <form id="RefundItemsToWarehouseForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="warehouseId" className="text-right">
            Хаашаа
          </Label>
          <Controller
            name="warehouseId"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <DivisionSelect
                value={field.value}
                name={field.name}
                onChange={field.onChange}
                disabled={isLoading}
                className="col-span-3 max-h-80 overflow-auto"
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default ChangeWarehouseToSelectedItemsForm

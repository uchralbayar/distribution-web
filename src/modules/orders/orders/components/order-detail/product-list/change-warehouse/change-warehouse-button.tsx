import { useChangeWarehouse } from "../../../../hooks/line-items/useChangeWarehouse"
import { OrderResponse } from "../../order-schema"
import { ProductResponse } from "../product-schema"
import ChangeWarehouseForm from "./change-warehouse-form"
import { ChangeWarehouseRequest } from "./change-warehouse-form-schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import { Loader2, Warehouse } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  order: OrderResponse
  item: ProductResponse
  onItemUpdated: () => void
}

export const ChangeWarehouseButton: React.FC<IProps> = ({ order, item, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useChangeWarehouse(order.id, item.id)
  const [container, setContainer] = React.useState<HTMLElement | null>(null)

  async function onSubmit(request: ChangeWarehouseRequest) {
    try {
      await mutateAsync(request)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (order.status.id != 1) {
    return <Warehouse className="h-4 w-4 text-muted-foreground" />
  }

  return (
    <SheetForm
      title="Агуулах хуваарилах"
      description="Энд тухайн барааны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
      open={open}
      onOpenChange={setOpen}
      contentRef={setContainer}
      form={
        <ChangeWarehouseForm container={container} isPending={isPending} item={item} onSubmit={onSubmit} />
      }
      footer={
        <Button type="submit" form="ChangeWarehouseForm" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
        </Button>
      }
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Warehouse className="h-4 w-4 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
    </SheetForm>
  )
}

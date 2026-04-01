import { useAddOrderItemsFromFile } from "../../../../hooks/line-items/useAddOrderItemsFromFile"
import { OrderResponse } from "../../order-schema"
import { AddOrderItemsFromFileForm } from "./add-order-items-from-file-form"
import { AddOrderItemsFromFileRequest } from "./add-order-items-from-file-form-schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { toast } from "@/components/ui/use-toast"
import { Loader2, PlusIcon, Save } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  order: OrderResponse
  onCreated: () => void
}

export const AddOrderItemsFromFileButton: React.FC<IProps> = ({ order, onCreated }) => {
  const { isPending, mutateAsync } = useAddOrderItemsFromFile(order.id)
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(request: AddOrderItemsFromFileRequest) {
    try {
      await mutateAsync(request)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      onCreated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <div>
      <Button
        variant="ghost"
        className="hover:text-primary"
        disabled={isPending || order.status.id != 1}
        onClick={() => setOpen(true)}
      >
        <PlusIcon className="mr-1 h-4 w-4" />
        <span>Цагаан файлаас бараа нэмэх</span>
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className={"min-w-[400px]"}>
          <SheetHeader>
            <SheetTitle>Захиалгад бараа нэмэх</SheetTitle>
            <SheetDescription>Энд файлаа оруулна уу. Дуусаад хадгалах дээр дарна уу.</SheetDescription>
          </SheetHeader>
          <div className="py-8">
            <AddOrderItemsFromFileForm isPending={isPending} onSubmit={handleSubmit} />
          </div>
          <SheetFooter>
            <Button form="AddOrderItemsFromFileForm" size="sm" disabled={isPending}>
              {isPending ? <Loader2 className="mr-1 h-4 w-4" /> : <Save className="mr-1 h-4 w-4" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}

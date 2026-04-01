import { useClearOrderItems } from "../../../../hooks/line-items/useClearOrderItems"
import { OrderResponse } from "../../order-schema"
import ErrorToast from "@/components/error-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, XIcon } from "lucide-react"
import React from "react"

interface IProps {
  order: OrderResponse
  onCleared: () => void
}

export const ClearOrderItemsButton: React.FC<IProps> = ({ order, onCleared }) => {
  const { isPending, mutateAsync } = useClearOrderItems(order.id)

  async function handleSubmit() {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа.",
      })

      onCleared()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" className="hover:text-danger" disabled={isPending || order.status.id != 1}>
          {isPending ? <Loader2 className="mr-1 h-4 w-4" /> : <XIcon className="mr-1 h-4 w-4" />}
          <span>Бүх барааг цэвэрлэх</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та бүх барааны мэдээллийг цэвэрлэхдээ итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            `<span className="text-lg font-bold">{order.number}</span>` дугаартай захиалгын бүх барааг
            устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар нягтлана уу.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Устгах</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

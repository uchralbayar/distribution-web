import useRemoveRefundItem from "../../../../hooks/useRemoveRefundItem"
import { IRefundItemResponse } from "../../../../types/Responses/IRefundItemResponse"
import { IRefundResponse } from "../../../../types/Responses/IRefundResponse"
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
import { toast } from "@/components/ui/use-toast"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  refund: IRefundResponse
  item: IRefundItemResponse
  onItemDeleted: () => void
}

const RemoveOrderItemButton: React.FC<IProps> = ({ refund, item, onItemDeleted }) => {
  const { isDeleting, mutateAsync } = useRemoveRefundItem(refund.id, item.id)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onItemDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (refund.status.id != 0 || item.isExternal) {
    return <Trash2 className="h-5 w-5 text-muted" />
  }

  if (isDeleting) {
    return <Loader2 className="h-4 w-4 animate-spin hover:text-danger" />
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Trash2 className="h-4 w-4 hover:text-danger" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та устгахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            <b>{item.product?.sku}</b> кодтой барааг устгах гэж байна.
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

export default RemoveOrderItemButton

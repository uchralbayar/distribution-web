import useDeleteTransportOrderItem from "../../hooks/useDeleteTransportOrderItem"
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
  orderId: string
  shipment: any
  onTransportOrderItemDeleted: () => void
}

const DeleteTransportOrderItemButton: React.FC<IProps> = ({
  orderId,
  shipment,
  onTransportOrderItemDeleted,
}) => {
  const { isDeleting, mutateAsync } = useDeleteTransportOrderItem(orderId, shipment.id)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onTransportOrderItemDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isDeleting) {
    return <Loader2 className="h-5 w-5 animate-spin hover:text-danger" />
  }

  // if (order.externalId || order.status != 30) {
  //   return <Trash2 className="h-5 w-5 text-muted" />
  // }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Trash2 className="h-5 w-5 hover:text-danger" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та устгахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            <b>
              {'"'}
              {shipment.date.value} {shipment.type.description}
              {'"'}
            </b>{" "}
            захиалгыг устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар нягтлана уу.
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

export default DeleteTransportOrderItemButton

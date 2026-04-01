import useDeleteTransportOrder from "../../hooks/useDeleteTransportOrder"
import { TransportOrderSummary } from "../../types/Responses/TransportOrderSummary"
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
  transportOrder: TransportOrderSummary
  onTransportOrderDeleted: () => void
}

const DeleteTransportOrderButton: React.FC<IProps> = ({ transportOrder, onTransportOrderDeleted }) => {
  const { isDeleting, mutateAsync } = useDeleteTransportOrder(transportOrder.id)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onTransportOrderDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isDeleting) {
    return <Loader2 className="h-5 w-5 animate-spin hover:text-danger" />
  }

  // if (transportOrder.externalId || transportOrder.status != 30) {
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
              {transportOrder.date} {transportOrder.significanceDescription}
              {'"'}
            </b>{" "}
            тээврийн хэрэгсэлийн захиалгыг устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар
            нягтлана уу.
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

export default DeleteTransportOrderButton

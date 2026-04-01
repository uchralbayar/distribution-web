import useCancelTransportOrder from "../../hooks/useCancelTransportOrder"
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
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Ban, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  transportOrder: TransportOrderSummary
  onTransportOrderCanceled: () => void
  disabled: boolean
}

const CancelTransportOrderButton: React.FC<IProps> = ({
  transportOrder,
  onTransportOrderCanceled,
  disabled,
}) => {
  const { isCanceling, mutateAsync } = useCancelTransportOrder(transportOrder.id)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай цуцаллаа",
      })

      onTransportOrderCanceled()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isCanceling) {
    return <Loader2 className="h-5 w-5 animate-spin hover:text-danger" />
  }

  if (disabled) {
    return <Ban className="h-5 w-5 text-gray-200 dark:text-secondary" />
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Ban className="h-5 w-5 hover:text-danger" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та цуцлахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            <b>
              {'"'}
              {transportOrder.date} {transportOrder.significanceDescription}
              {'"'}
            </b>{" "}
            тээврийн хэрэгсэлийн захиалгыг цуцлах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар
            нягтлана уу.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Цуцлах</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default CancelTransportOrderButton

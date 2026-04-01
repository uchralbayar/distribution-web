import useDeleteRefund from "../../hooks/useDeleteRefund"
import { IRefundSummaryResponse } from "../../types/Responses/RefundSummaryResponse"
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
  refund: IRefundSummaryResponse
  onRefundDeleted: () => void
}

const DeleteRefundButton: React.FC<IProps> = ({ refund, onRefundDeleted }) => {
  const { isDeleting, mutateAsync } = useDeleteRefund(refund.id)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onRefundDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isDeleting) {
    return <Loader2 className="h-5 w-5 animate-spin hover:text-danger" />
  }

  if (refund.externalId || refund.status.id != 0) {
    return <Trash2 className="h-5 w-5 text-muted" />
  }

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
              {refund.date.value} {refund.name}
              {'"'}
            </b>{" "}
            буцаалтын захиалгыг устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар нягтлана уу.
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

export default DeleteRefundButton

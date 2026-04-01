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
import useRemoveCustomerBranch from "@/features/customers/hooks/useRemoveCustomerBranch"
import { ICustomerAddressType } from "@/features/customers/types/Responses/customer-address-type"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  customerId: string
  branch: ICustomerAddressType
  onBranchDeleted: () => void
}

const DeleteCustomerBranchButton: React.FC<IProps> = ({ customerId, branch, onBranchDeleted }) => {
  const { isDeleting, mutateAsync } = useRemoveCustomerBranch(customerId, branch.id)
  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onBranchDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isDeleting) {
    return <Loader2 className="h-5 w-5 animate-spin hover:text-red-700" />
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Trash2 className="h-5 w-5 hover:text-red-700" />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та устгахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            <b>{branch.name}</b> нэртэй харилцагчийн салбарыг устгах гэж байна. Энэ үйлдлийг буцаах
            боломжгүй тул сайтар нягтлана уу.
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

export default DeleteCustomerBranchButton

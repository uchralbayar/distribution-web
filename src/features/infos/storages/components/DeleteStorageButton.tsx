import useDeleteStorage from "../hooks/useDeleteStorage"
import { IStorage } from "../types/storage"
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
  storage: IStorage
  onStorageDeleted: () => void
}

const DeleteStorageButton: React.FC<IProps> = ({ storage, onStorageDeleted }) => {
  const { isDeleting, mutateAsync } = useDeleteStorage()
  const handleSubmit = async () => {
    try {
      await mutateAsync(storage.id)

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onStorageDeleted()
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
            <b>{storage.name}</b> нэртэй байршлыг устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар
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

export default DeleteStorageButton

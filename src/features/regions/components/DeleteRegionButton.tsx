import useDeleteregion from "../hooks/useDeleteRegion"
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
  regionId: string
  regionDescription: string
  onRegionDeleted: () => void
}

const DeleteRegionButton: React.FC<IProps> = ({ regionId, regionDescription, onRegionDeleted }) => {
  const { isDeleting, mutateAsync } = useDeleteregion()
  const handleSubmit = async () => {
    try {
      await mutateAsync(regionId)

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onRegionDeleted()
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
            <b>{regionDescription}</b> нэртэй бүсчлэлийг устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул
            сайтар нягтлана уу.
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

export default DeleteRegionButton

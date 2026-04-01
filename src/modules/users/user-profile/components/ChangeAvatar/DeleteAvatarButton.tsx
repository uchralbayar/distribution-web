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
import { Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  onDeleted: () => void
  disabled: boolean
}

const DeleteAvatarButton: React.FC<IProps> = ({ onDeleted, disabled }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger disabled={disabled}>
        <div className={`flex items-center gap-2 ${disabled ? "text-muted" : "hover:text-red-700"}`}>
          <Trash2 className="h-5 w-5" />
          <span>Зураг устгах</span>
        </div>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та устгахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            Зураг устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар нягтлана уу.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>
          <AlertDialogAction onClick={() => onDeleted()}>Устгах</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteAvatarButton

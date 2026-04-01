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
import React, { ReactElement } from "react"

interface IProps {
  text: string
  children: ReactElement
  onAction: () => void
}

export const RestoreDialog: React.FC<IProps> = ({ text, children, onAction }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та сэргээхдээ итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            `<span className="text-lg font-bold">{text}</span>` сэргээх гэж байна. Энэ үйлдлийг буцаах
            боломжгүй тул сайтар нягтлана уу.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>
          <AlertDialogAction onClick={onAction}>Сэргээх</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

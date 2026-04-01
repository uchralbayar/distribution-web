import { IStorageDistance } from "../storage-distance-list/storage-distance"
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
  storageDistance: IStorageDistance
  onAction: () => void
  children: ReactElement
}

const DeleteStorageDistanceDialog: React.FC<IProps> = ({ storageDistance, onAction, children }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та устгахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            `
            <span className="text-lg font-bold">{`${storageDistance.fromStorageCode} - ${storageDistance.toStorageCode} `}</span>
            ` - кодтой байршил хоорондын зай устгах гэж байна. Энэ үйлдлийг буцаах боломжгүй тул сайтар
            нягтлана уу.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>
          <AlertDialogAction onClick={onAction}>Устгах</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteStorageDistanceDialog

import { IStorageDistance } from "../storage-distance-list/storage-distance"
import DeleteStorageDistanceDialog from "./delete-storage-distance-dialog"
import { useDeleteStorageDistance } from "./useDeleteStorageDistance"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  storageDistance: IStorageDistance
  onDeleted: () => void
}

const RemoveStorageDistanceButton: React.FC<IProps> = ({ storageDistance, onDeleted }) => {
  const { isDeleting, deleteAsync } = useDeleteStorageDistance(storageDistance.id)

  const handleSubmit = async () => {
    try {
      await deleteAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <DeleteStorageDistanceDialog storageDistance={storageDistance} onAction={handleSubmit}>
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin hover:text-danger" />
        ) : (
          <Trash2 className="h-4 w-4 cursor-pointer hover:text-danger" />
        )}
      </DeleteStorageDistanceDialog>
    </>
  )
}

export default RemoveStorageDistanceButton

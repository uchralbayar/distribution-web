import { IDivision } from "../division-list/division"
import DeleteDivisionDialog from "./delete-division-dialog"
import { useDeleteDivision } from "./useDeleteOrder"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  division: IDivision
  onDeleted: () => void
}

const RemoveDivisionButton: React.FC<IProps> = ({ division, onDeleted }) => {
  const { isDeleting, deleteAsync } = useDeleteDivision(division.id)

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
      <DeleteDivisionDialog number={division.code} onAction={handleSubmit}>
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin hover:text-danger" />
        ) : (
          <Trash2 className="h-4 w-4 cursor-pointer hover:text-danger" />
        )}
      </DeleteDivisionDialog>
    </>
  )
}

export default RemoveDivisionButton

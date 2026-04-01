import { useUpdateStoreman } from "../hooks/useUpdateStoreman"
import { StoremanListResponse } from "../types/storeman-list-response"
import UpdateStoremanSheet from "./update-storeman-sheet"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Edit, Loader2, RefreshCw } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  storeman: StoremanListResponse
  onChanged: () => void
}

const UpdateStoremanButton: React.FC<IProps> = ({ storeman, onChanged }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isUpdating, mutateAsync } = useUpdateStoreman(storeman.id)

  async function onSubmit(storageId: string) {
    try {
      await mutateAsync(storageId)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onChanged()
      setOpen(false)
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      {isUpdating ? (
        <div className="flex items-center gap-2 hover:text-blue-600">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      ) : (
        <div
          className="flex cursor-pointer items-center gap-2 hover:text-blue-600"
          onClick={() => setOpen(true)}
        >
          <Edit className="h-5 w-5" />
        </div>
      )}
      <UpdateStoremanSheet
        divisionId={storeman.divisionId}
        open={open}
        isUpdating={isUpdating}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default UpdateStoremanButton

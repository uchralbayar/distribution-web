import { MovementDetailResponse } from "../../movement-detail-schema"
import { IncomeItemResponse } from "../income-item-schema"
import { ChangeDifferenceReasonRequest } from "./change-difference-reason-form-schema"
import { ChangeDifferemceReasonSheet } from "./change-difference-reason-sheet"
import { useChangeDifferenceReason } from "./useChangeDifferenceReason"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  movement: MovementDetailResponse
  incomeItem: IncomeItemResponse
  onItemUpdated: () => void
}

export const ChangeDifferenceReasonButton: React.FC<IProps> = ({ movement, incomeItem, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useChangeDifferenceReason(movement.id, incomeItem.id)

  async function onSubmit(request: ChangeDifferenceReasonRequest) {
    try {
      await mutateAsync(request)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (!incomeItem.differenceReasonType) {
    return <div></div>
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Edit className="h-4 w-4 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <ChangeDifferemceReasonSheet
        open={open}
        isPending={isPending}
        incomeItem={incomeItem}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

import { CalculationResponse } from "../../calculation-schema"
import { DeliveryResponse } from "../delivery-schema"
import { SetDistanceFromData } from "./set-distance-form-schema"
import SetDistanceSheet from "./set-distance-sheet"
import { useSetDistance } from "./useSetDistance"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  calculation: CalculationResponse
  item: DeliveryResponse
  onItemUpdated: () => void
}

const SetDistanceButton: React.FC<IProps> = ({ calculation, item, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useSetDistance(calculation.id, item.distributeId, item.id)

  async function onSubmit(request: SetDistanceFromData) {
    try {
      await mutateAsync({ distance: Number(request.distance) })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (calculation.status.id > 1) {
    return <Edit className="h-4 w-4 text-muted-foreground" />
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Edit className="h-5 w-5 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <SetDistanceSheet
        open={open}
        isPending={isPending}
        item={item}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default SetDistanceButton

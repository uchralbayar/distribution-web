import { CalculationResponse } from "../../calculation-schema"
import { useAddDistributes } from "./useAddDistributes"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Truck } from "lucide-react"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  selectedIds: string[]
  onDataChanged: () => void
}

const AddDeliveriesButton: React.FC<IProps> = ({ calculation, selectedIds, onDataChanged }) => {
  const { isPending, mutateAsync } = useAddDistributes(calculation.id, onDataChanged)

  async function onSubmit() {
    try {
      mutateAsync({
        distributeIds: selectedIds,
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onDataChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (selectedIds <= []) {
    return (
      <Button variant="ghost" className="flex items-center gap-2" disabled>
        <Truck className="h-5 w-5" />
        <span>Түгээлт хуваарилах</span>
      </Button>
    )
  }

  return (
    <>
      {isPending ? (
        <Button variant="ghost" className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Түгээлт хуваарилах</span>
        </Button>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" onClick={() => onSubmit()}>
          <Truck className="h-5 w-5" />
          <span>Түгээлт хуваарилах</span>
        </Button>
      )}
    </>
  )
}

export default AddDeliveriesButton

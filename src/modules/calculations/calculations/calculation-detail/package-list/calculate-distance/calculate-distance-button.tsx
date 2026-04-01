import { CalculationResponse } from "../../calculation-schema"
import { PackageResponse } from "../package-schema"
import { useCalculateDistance } from "./useCalculateDistance"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCwIcon } from "lucide-react"
import React from "react"

interface IProps {
  calculation: CalculationResponse
  item: PackageResponse
  onItemUpdated: () => void
}

const CalculateDistanceButton: React.FC<IProps> = ({ calculation, item, onItemUpdated }) => {
  const { isPending, mutateAsync } = useCalculateDistance(calculation.id, item.distributeId, item.id)

  async function onSubmit() {
    try {
      mutateAsync()
      toast({
        title: "Амжилттай",
        description: "Дахин тооцоолох хүсэлт явууллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (calculation?.status.id > 1) {
    return <RefreshCwIcon className="h-5 w-5 text-muted-foreground" />
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <RefreshCwIcon className="h-5 w-5 cursor-pointer hover:text-warning" onClick={onSubmit} />
      )}
    </>
  )
}

export default CalculateDistanceButton

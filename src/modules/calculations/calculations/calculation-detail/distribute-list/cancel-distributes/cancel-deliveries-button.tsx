import { useCancelDistrutes } from "./useCancelDistributes"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { LucideX } from "lucide-react"
import { Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  calculationId: string
  selectedIds: string[]
  onDataChanged: () => void
}

const CancelDeliveriesButton: React.FC<IProps> = ({ calculationId, selectedIds, onDataChanged }) => {
  const { isPending, mutateAsync } = useCancelDistrutes(calculationId, onDataChanged)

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
        <LucideX className="h-5 w-5" />
        <span>Түгээлт цуцлах</span>
      </Button>
    )
  }

  return (
    <>
      {isPending ? (
        <Button variant="ghost" className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Түгээлт цуцлах</span>
        </Button>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" onClick={() => onSubmit()}>
          <LucideX className="h-5 w-5" />
          <span>Түгээлт цуцлах</span>
        </Button>
      )}
    </>
  )
}

export default CancelDeliveriesButton

import { CalculationResponse } from "../../calculation-schema"
import { PackageResponse } from "../package-schema"
import { SetTariffFromData } from "./set-tariff-form-schema"
import SetTariffSheet from "./set-tariff-sheet"
import { useSetTariff } from "./useSetTarif"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  calculation: CalculationResponse
  item: PackageResponse
  onItemUpdated: () => void
}

const SetTariffButton: React.FC<IProps> = ({ calculation, item, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useSetTariff(calculation.id, item.distributeId, item.id)

  async function onSubmit(request: SetTariffFromData) {
    try {
      await mutateAsync({ tariff: Number(request.tariff) })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (calculation?.status.id > 1) {
    return <Edit className="h-5 w-5 text-muted-foreground" />
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Edit className="h-5 w-5 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <SetTariffSheet open={open} isPending={isPending} item={item} setOpen={setOpen} onSubmit={onSubmit} />
    </>
  )
}

export default SetTariffButton

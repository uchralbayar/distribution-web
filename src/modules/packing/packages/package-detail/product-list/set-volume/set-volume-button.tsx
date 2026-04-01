import { PackageResponse } from "../../package-scheme"
import { ProductResponse } from "../product-schema"
import { SetVolumeFromData } from "./set-volume-form-schema"
import SetVolumeSheet from "./set-volume-sheet"
import { useSetVolume } from "./useSetVolume"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  packages: PackageResponse
  item: ProductResponse
  onItemUpdated: () => void
}

const SetVolumeButton: React.FC<IProps> = ({ packages, item, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useSetVolume(packages.id, item.id)

  async function onSubmit(request: SetVolumeFromData) {
    try {
      await mutateAsync({ volume: Number(request.volume) })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Edit className="h-5 w-5 cursor-pointer hover:text-warning" onClick={() => setOpen(true)} />
      )}
      <SetVolumeSheet open={open} isPending={isPending} item={item} setOpen={setOpen} onSubmit={onSubmit} />
    </>
  )
}

export default SetVolumeButton

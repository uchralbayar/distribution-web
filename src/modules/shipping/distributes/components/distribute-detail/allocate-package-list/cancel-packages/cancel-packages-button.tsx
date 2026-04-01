import { useCancelPackages } from "./useCancelPackages"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { LucidePackageMinus, LucidePackageX, LucideX } from "lucide-react"
import { Loader2, Package, Package2, Package2Icon, PackageCheckIcon } from "lucide-react"
import React from "react"

interface IProps {
  distributeId: string
  selectedIds: string[]
  onDataChanged: () => void
}

const CancelPackagesButton: React.FC<IProps> = ({ distributeId, selectedIds, onDataChanged }) => {
  const { isPending, mutateAsync } = useCancelPackages(distributeId, onDataChanged)

  async function onSubmit() {
    try {
      mutateAsync({
        packageIds: selectedIds,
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
        <LucidePackageX className="h-5 w-5" />
        <span>Пакеж цуцлах</span>
      </Button>
    )
  }

  return (
    <>
      {isPending ? (
        <Button variant="ghost" className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Пакеж цуцлах</span>
        </Button>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" onClick={() => onSubmit()}>
          <LucidePackageX className="h-5 w-5" />
          <span>Пакеж цуцлах</span>
        </Button>
      )}
    </>
  )
}

export default CancelPackagesButton

import { useAddPackages } from "./useAddPackages"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Package, Warehouse } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  distributeId: string
  selectedIds: string[]
  onDataChanged: () => void
}

const AddPackagesButton: React.FC<IProps> = ({ distributeId, selectedIds, onDataChanged }) => {
  const { isPending, mutateAsync } = useAddPackages(distributeId, onDataChanged)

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
        <Package className="h-5 w-5" />
        <span>Пакеж хуваарилах</span>
      </Button>
    )
  }

  return (
    <>
      {isPending ? (
        <Button variant="ghost" className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Пакеж хуваарилах</span>
        </Button>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" onClick={() => onSubmit()}>
          <Package className="h-5 w-5" />
          <span>Пакеж хуваарилах</span>
        </Button>
      )}
    </>
  )
}

export default AddPackagesButton

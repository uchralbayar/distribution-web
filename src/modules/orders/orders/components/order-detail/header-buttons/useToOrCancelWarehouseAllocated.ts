import { useCancelWarehouseAllocated } from "../../../hooks/useCancelWarehouseAllocated"
import { useToWarehouseAllocated } from "../../../hooks/useToWarehouseAllocated"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useToOrCancelWarehouseAllocated(id: string, status: number, onSuccess?: () => void) {
  const isCancel = status > 1
  const disabled = status !== 1 && status !== 2

  const to = useToWarehouseAllocated(id)
  const cancel = useCancelWarehouseAllocated(id)

  const handleSubmit = async () => {
    try {
      if (isCancel) {
        await cancel.mutateAsync()
      } else {
        await to.mutateAsync()
      }
      onSuccess?.()
      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isCancel, isPending: to.isPending || cancel.isPending, disabled, handleSubmit }
}

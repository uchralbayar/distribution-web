import { useCancelReadyDistribute } from "../../../hooks/useCancelReadyDistribute"
import { useToReadyDistribute } from "../../../hooks/useToReadyDistribute"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useToOrCancelReady(id: string, status: number, onSuccess?: () => void) {
  const isCancel = status > 0
  const disabled = status !== 0 && status !== 1

  const to = useToReadyDistribute(id)
  const cancel = useCancelReadyDistribute(id)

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

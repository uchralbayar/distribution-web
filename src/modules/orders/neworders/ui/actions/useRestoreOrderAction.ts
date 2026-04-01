import { useRestoreOrder } from "../../data/use-cases/mutations/useRestoreOrder"
import { OrderConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useRestoreOrderAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useRestoreOrder(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: OrderConstants.texts.restore.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

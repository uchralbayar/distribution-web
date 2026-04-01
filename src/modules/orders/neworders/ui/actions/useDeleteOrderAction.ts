import { useDeleteOrder } from "../../data/use-cases/mutations/useDeleteOrder"
import { OrderConstants } from "../constants"
import { DeleteOrderFormData } from "../forms/delete/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useDeleteOrderAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useDeleteOrder(id)

  async function handleSubmit(data: DeleteOrderFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: OrderConstants.texts.delete.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

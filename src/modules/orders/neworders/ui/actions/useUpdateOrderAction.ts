import { UpdateOrderRequest } from "../../data/contracts/UpdateOrderRequest"
import { useUpdateOrder } from "../../data/use-cases/mutations/useUpdateOrder"
import { OrderConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useUpdateOrderAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useUpdateOrder(id)

  async function handleSubmit(data: UpdateOrderRequest) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: OrderConstants.texts.edit.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

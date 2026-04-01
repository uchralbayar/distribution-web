import { CreateOrderRequest } from "../../data/contracts/CreateOrderRequest"
import { useCreateOrder } from "../../data/use-cases/mutations/useCreateOrder"
import { OrderConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useCreateOrderAction(onSuccess?: () => void) {
  const { isPending, mutateAsync } = useCreateOrder()

  async function handleSubmit(data: CreateOrderRequest) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: OrderConstants.texts.create.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

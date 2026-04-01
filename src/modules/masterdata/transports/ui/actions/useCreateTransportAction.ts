import { useCreateTransport } from "../../data/use-cases/mutations/useCreateTransport"
import { TransportConstants } from "../constants"
import { TransportFormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useCreateTransportAction(onSuccess?: () => void) {
  const { isPending, mutateAsync } = useCreateTransport()

  async function handleSubmit(data: TransportFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: TransportConstants.texts.create.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

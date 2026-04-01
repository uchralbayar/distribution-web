import { useUpdateTransport } from "../../data/use-cases/mutations/useUpdateTransport"
import { TransportConstants } from "../constants"
import { TransportFormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useUpdateTransportAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useUpdateTransport(id)

  async function handleSubmit(data: TransportFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: TransportConstants.texts.edit.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

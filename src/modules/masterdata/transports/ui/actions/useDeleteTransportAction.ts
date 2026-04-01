import { useDeleteTransport } from "../../data/use-cases/mutations/useDeleteTransport"
import { TransportConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useDeleteTransportAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useDeleteTransport(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: TransportConstants.texts.delete.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

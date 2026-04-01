import { useRestoreTransport } from "../../data/use-cases/mutations/useRestoreTransport"
import { TransportConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useRestoreTransportAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useRestoreTransport(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: TransportConstants.texts.restore.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

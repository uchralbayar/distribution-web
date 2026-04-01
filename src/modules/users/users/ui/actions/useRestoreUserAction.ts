import { useRestoreUser } from "../../data/use-cases/mutations/useRestoreUser"
import { UserConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useRestoreUserAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useRestoreUser(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: UserConstants.texts.restore.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

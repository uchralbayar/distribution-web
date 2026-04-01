import { useDeleteUser } from "../../data/use-cases/mutations/useDeleteUser"
import { UserConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useDeleteUserAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useDeleteUser(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: UserConstants.texts.delete.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

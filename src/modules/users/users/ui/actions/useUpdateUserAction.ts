import { useUpdateUser } from "../../data/use-cases/mutations/useUpdateUser"
import { UserConstants } from "../constants"
import { UserFormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useUpdateUserAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useUpdateUser(id)

  async function handleSubmit(data: UserFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: UserConstants.texts.edit.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

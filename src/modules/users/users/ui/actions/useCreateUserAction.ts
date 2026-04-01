import { useCreateUser } from "../../data/use-cases/mutations/useCreateUser"
import { UserConstants } from "../constants"
import { UserFormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useCreateUserAction(onSuccess?: () => void) {
  const { isPending, mutateAsync } = useCreateUser()

  async function handleSubmit(data: UserFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: UserConstants.texts.create.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

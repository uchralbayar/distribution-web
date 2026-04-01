import { useCreateOtp } from "../../data/use-cases/mutations/useCreateOtp"
import { UserConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useCreateOtpAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useCreateOtp(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: UserConstants.texts.createOtp.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

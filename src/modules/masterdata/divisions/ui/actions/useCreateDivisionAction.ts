import { useCreateDivision } from "../../data/use-cases/mutations/useCreateDivision"
import { DivisionConstants } from "../constants"
import { DivisionFormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useCreateDivisionAction(onSuccess?: () => void) {
  const { isPending, mutateAsync } = useCreateDivision()

  async function handleSubmit(data: DivisionFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: DivisionConstants.texts.create.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

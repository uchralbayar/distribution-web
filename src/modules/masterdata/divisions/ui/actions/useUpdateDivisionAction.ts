import { useUpdateDivision } from "../../data/use-cases/mutations/useUpdateDivision"
import { DivisionConstants } from "../constants"
import { DivisionFormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useUpdateDivisionAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useUpdateDivision(id)

  async function handleSubmit(data: DivisionFormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: DivisionConstants.texts.edit.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

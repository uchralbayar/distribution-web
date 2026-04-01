import { useDeleteDivision } from "../../data/use-cases/mutations/useDeleteDivision"
import { DivisionConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useDeleteDivisionAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useDeleteDivision(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: DivisionConstants.texts.delete.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

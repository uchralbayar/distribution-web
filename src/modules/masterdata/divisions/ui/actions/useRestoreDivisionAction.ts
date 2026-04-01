import { useRestoreDivision } from "../../data/use-cases/mutations/useRestoreDivision"
import { DivisionConstants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useRestoreDivisionAction(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useRestoreDivision(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: DivisionConstants.texts.restore.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

import { useDelete__Entity__ } from "../../data/use-cases/mutations/useDelete__Entity__"
import { __Entity__Constants } from "../constants"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useDelete__Entity__Action(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useDelete__Entity__(id)

  async function handleSubmit() {
    try {
      await mutateAsync()
      onSuccess?.()
      toast({ title: "Амжилттай", description: __Entity__Constants.texts.delete.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}


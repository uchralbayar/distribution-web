import { useCreate__Entity__ } from "../../data/use-cases/mutations/useCreate__Entity__"
import { __Entity__Constants } from "../constants"
import { __Entity__FormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useCreate__Entity__Action(onSuccess?: () => void) {
  const { isPending, mutateAsync } = useCreate__Entity__()

  async function handleSubmit(data: __Entity__FormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: __Entity__Constants.texts.create.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}


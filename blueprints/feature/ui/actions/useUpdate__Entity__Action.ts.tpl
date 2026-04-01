import { useUpdate__Entity__ } from "../../data/use-cases/mutations/useUpdate__Entity__"
import { __Entity__Constants } from "../constants"
import { __Entity__FormData } from "../form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useUpdate__Entity__Action(id: string, onSuccess?: () => void) {
  const { isPending, mutateAsync } = useUpdate__Entity__(id)

  async function handleSubmit(data: __Entity__FormData) {
    try {
      await mutateAsync(data)
      onSuccess?.()
      toast({ title: "Амжилттай", description: __Entity__Constants.texts.edit.successMessage })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}


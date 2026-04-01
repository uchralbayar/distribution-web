import { updateStoreman } from "../storemans-api"
import { useMutation } from "@tanstack/react-query"

export const useUpdateStoreman = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-storeman", id],
    mutationFn: (storageId: string) => updateStoreman(id, storageId),
    retry: false,
  })

  return { isUpdating: isPending, mutateAsync }
}

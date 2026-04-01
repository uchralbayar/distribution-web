import { restoreTransportModel } from "../transport-models-apis"
import { useMutation } from "@tanstack/react-query"

export const useRestoreTransportModel = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["restore-transport-model", id],
    mutationFn: () => restoreTransportModel(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}

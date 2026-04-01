import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const removeDistributeAsync = async (calculationId: string, distributeId: string) => {
  const { data } = await api.delete(CalculationsRoutes.cancelDistribute(calculationId, distributeId))
  return data
}

export const useRemoveDistribute = (calculationId: string, distributeId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["remove-distribute", calculationId, distributeId],
    mutationFn: async () => {
      return await removeDistributeAsync(calculationId, distributeId)
    },
    retry: false,
  })

  return { isRemoving: isPending, removeAsync: mutateAsync }
}

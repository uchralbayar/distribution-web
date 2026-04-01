import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const addDistributeAsync = async (calculationId: string, distributeId: string) => {
  const { data } = await api.post(CalculationsRoutes.addDistribute(calculationId), distributeId)
  return data
}

export const useAddDistribute = (calculationId: string, distributeId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["add-package", calculationId, distributeId],
    mutationFn: async () => {
      return await addDistributeAsync(calculationId, distributeId)
    },
    retry: false,
  })

  return { isAdding: isPending, addAsync: mutateAsync }
}

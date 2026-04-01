import { CalculationsRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const deleteCalculationAsync = async (id: string) => {
  return await api.delete(CalculationsRoutes.delete(id))
}

export const useDeleteCalculation = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-calculation", id],
    mutationFn: async () => await deleteCalculationAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}

import { CalculationsRoutes } from "../../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const calculateDistanceAsync = async (id: string, distributeId: string, packageId: string) => {
  return await api.put(CalculationsRoutes.calculateDistance(id, distributeId, packageId))
}

export const useCalculateDistance = (id: string, distributeId: string, packageId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["set-tariff-package", id],
    mutationFn: async () => {
      return await calculateDistanceAsync(id, distributeId, packageId)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}

import { CalculationsRoutes } from "../api-routes"
import { UpdateCalculationRequest } from "./update-calculation-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const updateCalculationAsync = async (id: string, request: UpdateCalculationRequest) => {
  return await api.put(CalculationsRoutes.update(id), request)
}

export const useUpdateCalculation = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-calculation", id],
    mutationFn: async (request: UpdateCalculationRequest) => await updateCalculationAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}

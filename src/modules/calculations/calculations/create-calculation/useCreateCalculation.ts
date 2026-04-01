import { CalculationsRoutes } from "../api-routes"
import { CreateCalculationRequest } from "./create-calculation-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const createCalculationAsync = async (request: CreateCalculationRequest) => {
  return await api.post(CalculationsRoutes.create, request)
}

export const useCreateCalculation = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-calculation"],
    mutationFn: createCalculationAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}

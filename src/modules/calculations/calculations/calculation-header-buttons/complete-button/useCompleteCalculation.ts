"use client"

import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const completeCalculationAsync = async (id: string) => {
  return await api.put(CalculationsRoutes.completeCalculation(id))
}

const useCompleteCalculation = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["complete-calculation", id],
    mutationFn: async () => {
      return await completeCalculationAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCompleteCalculation

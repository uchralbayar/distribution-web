"use client"

import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const cancelCalculationGenerateAsync = async (id: string) => {
  return await api.put(CalculationsRoutes.cancelCalculationGenerate(id))
}

const useCancelCalculationGenerate = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-invoice-generated", id],
    mutationFn: async () => {
      return await cancelCalculationGenerateAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCancelCalculationGenerate

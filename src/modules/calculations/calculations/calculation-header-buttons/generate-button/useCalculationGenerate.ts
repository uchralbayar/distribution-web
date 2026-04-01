"use client"

import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const calculationGenerateAsync = async (id: string) => {
  return await api.put(CalculationsRoutes.calculationGenerate(id))
}

const useCalculationGenerate = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["to-calculation-generate", id],
    mutationFn: async () => {
      return await calculationGenerateAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCalculationGenerate

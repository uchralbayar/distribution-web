"use client"

import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const cancelCalculationCompletedAsync = async (id: string) => {
  return await api.put(CalculationsRoutes.cancelCalculationCompleted(id))
}

const useCancelCalculationCompleted = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-calculation-completed", id],
    mutationFn: async () => {
      return await cancelCalculationCompletedAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCancelCalculationCompleted

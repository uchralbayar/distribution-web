"use client"

import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const cancelCalculationSentAsync = async (id: string) => {
  return await api.put(CalculationsRoutes.cancelCalculationSent(id))
}

const useCancelCalculationSent = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-calculation-sent-invoices", id],
    mutationFn: async () => {
      return await cancelCalculationSentAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCancelCalculationSent

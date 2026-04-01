"use client"

import { CalculationsRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const calculationSendAsync = async (id: string) => {
  return await api.put(CalculationsRoutes.calculationSend(id))
}

const useCalculationSend = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["to-calculation-send-invoices", id],
    mutationFn: async () => {
      return await calculationSendAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCalculationSend

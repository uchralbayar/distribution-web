"use client"

import { InvoicesRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const cancelInvoiceReturnAsync = async (id: string) => {
  return await api.put(InvoicesRoutes.cancelInvoiceReturn(id))
}

const useCancelInvoiceReturn = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-invoice-return", id],
    mutationFn: async () => {
      return await cancelInvoiceReturnAsync(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCancelInvoiceReturn

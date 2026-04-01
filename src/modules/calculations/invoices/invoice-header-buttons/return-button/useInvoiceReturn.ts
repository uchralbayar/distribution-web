"use client"

import { InvoicesRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const invoiceReturnAsync = async (id: string, reason: string) => {
  return await api.put(InvoicesRoutes.invoiceReturn(id), { reason })
}

const useInvoiceReturn = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["to-invoice-return", id],
    mutationFn: async (reason: string) => {
      return await invoiceReturnAsync(id, reason)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useInvoiceReturn

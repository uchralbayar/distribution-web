"use client"

import { InvoicesRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const invoiceApproved = async (id: string) => {
  return await api.put(InvoicesRoutes.invoiceApproved(id))
}

const useInvoiceApproved = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["to-invoice-approved", id],
    mutationFn: async () => {
      return await invoiceApproved(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useInvoiceApproved

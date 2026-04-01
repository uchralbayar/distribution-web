"use client"

import { InvoicesRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const cancelInvoiceApproved = async (id: string) => {
  return await api.put(InvoicesRoutes.cancelInvoiceApproved(id))
}

const useCancelInvoiceApproved = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["cancel-invoice-approved", id],
    mutationFn: async () => {
      return await cancelInvoiceApproved(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useCancelInvoiceApproved

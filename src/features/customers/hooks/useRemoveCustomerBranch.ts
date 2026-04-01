"use client"

import { removeCustomerBranch } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useRemoveCustomerBranch = (id: string, branchId: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["remove-customer-branch", id, branchId],
    mutationFn: async () => {
      return await removeCustomerBranch(id, branchId)
    },
    retry: false,
  })

  return { isDeleting: isLoading, mutateAsync }
}

export default useRemoveCustomerBranch

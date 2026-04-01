"use client"

import { updateCustomerBranch } from "../apis"
import { UpdateBranchRequest } from "../types/Requests/update-branch-request"
import { useMutation } from "@tanstack/react-query"

const useUpdateCustomer = (id: string, branchId: string) => {
  const { isPending: isUpdating, mutateAsync } = useMutation({
    mutationKey: ["update-customer-branch"],
    mutationFn: async (request: UpdateBranchRequest) => {
      return await updateCustomerBranch(id, branchId, request)
    },
    retry: false,
  })

  return { isUpdating, mutateAsync }
}

export default useUpdateCustomer

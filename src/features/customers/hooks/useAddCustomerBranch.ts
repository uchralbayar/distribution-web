"use client"

import { addCustomerBranch } from "../apis"
import { IAddBranchRequest } from "../types/Requests/add-branch-request"
import { useMutation } from "@tanstack/react-query"

const useAddCustomerBranch = (id: string) => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["add-customer-branch"],
    mutationFn: async (request: IAddBranchRequest) => {
      return await addCustomerBranch(id, request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useAddCustomerBranch

"use client"

import { getCustomerBranches } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetCustomerBranches = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["branches"],
    queryFn: async () => {
      return await getCustomerBranches()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetCustomerBranches

"use client"

import { getCustomers } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetCustomers = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["customers"],
    queryFn: async () => {
      return await getCustomers()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetCustomers

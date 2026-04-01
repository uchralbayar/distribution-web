"use client"

import { getCustomerById } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useCustomerById = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["customers", id],
    queryFn: async () => {
      return await getCustomerById(id)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useCustomerById

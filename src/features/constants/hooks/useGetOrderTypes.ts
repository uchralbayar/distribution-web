"use client"

import { getOrderTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetOrderTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-order-types"],
    queryFn: async () => {
      return await getOrderTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetOrderTypes

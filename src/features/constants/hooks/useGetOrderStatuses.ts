"use client"

import { getOrderStatuses } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetOrderStatuses = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-order-statuses"],
    queryFn: async () => {
      return await getOrderStatuses()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetOrderStatuses

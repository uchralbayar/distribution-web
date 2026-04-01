"use client"

import { getOrderItemStatuses } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetOrderItemStatuses = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-order-item-statuses"],
    queryFn: async () => {
      return await getOrderItemStatuses()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetOrderItemStatuses

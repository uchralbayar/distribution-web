"use client"

import { getRefundItemById } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetRefundItemById = (id: string, itemId: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["refund-item", id, itemId],
    queryFn: async () => {
      return await getRefundItemById(id, itemId)
    },
    retry: false,
  })

  return { item: data, isLoading, error: error as any, refetch }
}

export default useGetRefundItemById

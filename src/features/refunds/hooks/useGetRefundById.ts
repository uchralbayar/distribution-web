"use client"

import { getRefundById } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetRefundById = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["refund", id],
    queryFn: async () => {
      return await getRefundById(id)
    },
    retry: false,
  })

  return { refund: data, isLoading, error: error as any, refetch }
}

export default useGetRefundById

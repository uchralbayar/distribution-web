"use client"

import { getTransportOrderById } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetTransportOrderById = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["transport-order", id],
    queryFn: async () => {
      return await getTransportOrderById(id)
    },
    retry: false,
  })

  return { transportOrder: data, isLoading, error: error as any, refetch }
}

export default useGetTransportOrderById

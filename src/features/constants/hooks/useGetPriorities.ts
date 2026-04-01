"use client"

import { getPriorities } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetPriorities = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-priorities"],
    queryFn: async () => {
      return await getPriorities()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetPriorities

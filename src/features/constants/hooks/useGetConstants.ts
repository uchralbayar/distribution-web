"use client"

import { getConstants } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetConstants = (type: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-constants", type],
    queryFn: async () => {
      return await getConstants(type)
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetConstants

"use client"

import { getRegionById } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useRegionById = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["regions", id],
    queryFn: async () => {
      return await getRegionById(id)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useRegionById

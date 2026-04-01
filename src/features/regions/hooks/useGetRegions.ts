"use client"

import { getRegions } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetRegions = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["regions"],
    queryFn: async () => {
      return await getRegions()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetRegions

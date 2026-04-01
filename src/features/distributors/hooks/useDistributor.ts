"use client"

import { getDistributors } from "../apis"
import { IDistributor } from "../types/distributor"
import { useQuery } from "@tanstack/react-query"

const useDistributors = () => {
  const { data, isLoading, error, refetch } = useQuery<IDistributor[]>({
    queryKey: ["distributors"],
    queryFn: async () => {
      return await getDistributors()
    },
    retry: false,
    gcTime: 180000,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useDistributors

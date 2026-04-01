"use client"

import { getCustomersForSelector } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetCustomersForSelector = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-customers-for-selector"],
    queryFn: async () => {
      return await getCustomersForSelector()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetCustomersForSelector

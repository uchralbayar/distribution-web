"use client"

import { getSoumSummaries } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetSoumSummaries = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-soum-summaries"],
    queryFn: async () => {
      return await getSoumSummaries()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetSoumSummaries

"use client"

import { getAimagSummaries } from "../apis"
import { IAimagSummaryResponse } from "../types/responses/IAimagSummaryResponse"
import { useQuery } from "@tanstack/react-query"

const useGetAimagSummaries = () => {
  const { data, isLoading, error, refetch } = useQuery<IAimagSummaryResponse[]>({
    queryKey: ["get-aimag-summaries"],
    queryFn: async () => {
      return await getAimagSummaries()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetAimagSummaries

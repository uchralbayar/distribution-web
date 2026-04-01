"use client"

import { getSoums } from "../apis"
import { IAimagResponse } from "../types/responses/IAimagResponse"
import { useQuery } from "@tanstack/react-query"

const useAimags = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery<IAimagResponse>({
    queryKey: ["use-soums"],
    queryFn: async () => {
      return await getSoums(id)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useAimags

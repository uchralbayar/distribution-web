"use client"

import { getBags } from "../apis"
import { ISoumResponse } from "../types/responses/ISoumResponse"
import { useQuery } from "@tanstack/react-query"

const useBags = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery<ISoumResponse>({
    queryKey: ["use-bags"],
    queryFn: async () => {
      return await getBags(id)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useBags

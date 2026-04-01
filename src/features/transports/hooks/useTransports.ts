"use client"

import { getTransports } from "../transports-api"
import { useQuery } from "@tanstack/react-query"

export const useTransports = (isIncludeDeleted?: boolean) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-transports"],
    queryFn: async () => {
      return await getTransports(isIncludeDeleted || false)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useTransports

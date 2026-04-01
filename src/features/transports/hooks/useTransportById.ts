"use client"

import { getTransportById } from "../transports-api"
import { useQuery } from "@tanstack/react-query"

export const useGetTransportById = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-transport-by-id", id],
    queryFn: () => getTransportById(id),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any }
}

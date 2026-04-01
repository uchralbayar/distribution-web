"use client"

import { getTariffById } from "../apis"
import { TariffResponse } from "../types/tariff-response"
import { useQuery } from "@tanstack/react-query"

const useGetTariffById = (id: string) => {
  const { data, isLoading, error, refetch } = useQuery<TariffResponse>({
    queryKey: ["get-tariff-by-id", id],
    queryFn: async () => {
      return await getTariffById(id)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetTariffById

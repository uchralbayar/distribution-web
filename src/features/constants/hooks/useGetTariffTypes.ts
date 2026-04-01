"use client"

import { getTariffTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetTariffTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-tariff-types"],
    queryFn: async () => {
      return await getTariffTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetTariffTypes

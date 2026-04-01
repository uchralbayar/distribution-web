"use client"

import { getTariffs } from "../apis"
import { TariffFilterParams } from "../components/tariff-list/filter/tariff-filter-schema"
import { TariffListResponse } from "../types/tariff-list-response"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const useGetTariffs = (filterParams: TariffFilterParams) => {
  const { data, isLoading, error, refetch } = useQuery<PagedData<TariffListResponse>>({
    queryKey: ["get-tariffs"],
    queryFn: async () => {
      return await getTariffs(filterParams)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetTariffs

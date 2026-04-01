"use client"

import { getSaleTypes } from "@/features/constants/apis"
import { IConstantResponse } from "@/features/constants/types/IConstantResponse"
import { useQuery } from "@tanstack/react-query"

const useGetSaleTypes = () => {
  const { data, isLoading, error, refetch } = useQuery<IConstantResponse[]>({
    queryKey: ["sale-types"],
    queryFn: async () => {
      return await getSaleTypes()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetSaleTypes

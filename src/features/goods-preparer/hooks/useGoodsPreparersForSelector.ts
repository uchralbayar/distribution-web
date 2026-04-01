"use client"

import { getGoodsPreparersForSelector } from "../apis"
import { IGoodsPreparer } from "../types/goods-preparer"
import { useQuery } from "@tanstack/react-query"

const useGoodsPreparersForSelector = () => {
  const { data, isLoading, error, refetch } = useQuery<IGoodsPreparer[]>({
    queryKey: ["get-goods-preparers-for-selector"],
    queryFn: async () => {
      return await getGoodsPreparersForSelector()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGoodsPreparersForSelector

"use client"

import { getTransportOrders } from "../apis"
import { getTransportOrderFilterArgs, getTransportOrderPaginationParam } from "../local-storage"
import { useQuery } from "@tanstack/react-query"

const useGetTransportOrders = () => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-transport-orders"],
    queryFn: async () => {
      const filterArgs = getTransportOrderFilterArgs()
      const paginationParam = getTransportOrderPaginationParam()

      return await getTransportOrders(
        filterArgs.beginDate,
        filterArgs.endDate,
        paginationParam.page,
        paginationParam.pageSize,
        filterArgs.weight,
        filterArgs.volume
      )
    },
    retry: false,
  })

  return { pagedTransportOrders: data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

export default useGetTransportOrders

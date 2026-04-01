"use client"

import { getRefunds } from "../apis"
import { getRefundFilterArgs, getRefundPaginationParam } from "../local-storage"
import { useQuery } from "@tanstack/react-query"

const useGetRefunds = () => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-refunds"],
    queryFn: async () => {
      const filterArgs = getRefundFilterArgs()

      return await getRefunds(filterArgs.beginDate, filterArgs.endDate)
    },
    retry: false,
  })

  return { refunds: data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

export default useGetRefunds

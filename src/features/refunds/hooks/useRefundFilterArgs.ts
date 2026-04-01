"use client"

import { getRefundFilterArgs, setRefundFilterArgs } from "../local-storage"
import { IRefundFilterArgs } from "../types/IRefundFilterArgs"
import { useMutation, useQuery } from "@tanstack/react-query"

const useGetRefundFilterArgs = () => {
  const { data, isLoading, refetch } = useQuery<IRefundFilterArgs>({
    queryKey: ["get-refund-filter-args"],
    queryFn: async () => {
      return getRefundFilterArgs()
    },
    retry: false,
  })

  return { filterArgs: data!, isLoading, refetch }
}

const useSetRefundFilterArgs = () => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["set-refund-filter-args"],
    mutationFn: async (filterArgs: IRefundFilterArgs) => {
      await setRefundFilterArgs(filterArgs)
    },
    retry: false,
  })

  return { isChanging: isLoading, mutateAsync }
}

export { useGetRefundFilterArgs, useSetRefundFilterArgs }

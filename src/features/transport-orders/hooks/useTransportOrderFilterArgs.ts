"use client"

import { getTransportOrderFilterArgs, setTransportOrderFilterArgs } from "../local-storage"
import { ITransportOrderListFilterArgs } from "../types/Responses/ITransportOrderListFilterArgs"
import { useMutation, useQuery } from "@tanstack/react-query"

const useGetTransportOrderFilterArgs = () => {
  const { data, isLoading, refetch } = useQuery<ITransportOrderListFilterArgs>({
    queryKey: ["get-transport-order-filter-args"],
    queryFn: async () => {
      return getTransportOrderFilterArgs()
    },
    retry: false,
  })

  return { filterArgs: data!, isLoading, refetch }
}

const useSetTransportOrderFilterArgs = () => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["set-transport-order-filter-args"],
    mutationFn: async (filterArgs: ITransportOrderListFilterArgs) => {
      await setTransportOrderFilterArgs(filterArgs)
    },
    retry: false,
  })

  return { isChanging: isLoading, mutateAsync }
}

export { useGetTransportOrderFilterArgs, useSetTransportOrderFilterArgs }

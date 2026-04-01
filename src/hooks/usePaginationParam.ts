"use client"

import { getPaginationParam, setPaginationParam } from "@/lib/local-storage"
import { PaginationParam } from "@/types/pagination-param"
import { useMutation, useQuery } from "@tanstack/react-query"

const useGetPaginationParam = (storeKey: string) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["get-pagination-param", storeKey],
    queryFn: async () => {
      return getPaginationParam(storeKey)
    },
    retry: false,
  })

  return {
    paginationParam: data!,
    isPaginationLoading: isLoading,
    paginationRefetch: refetch,
  }
}

const useSetPaginationParam = (storeKey: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["set-pagination-param", storeKey],
    mutationFn: async (param: PaginationParam) => {
      setPaginationParam(storeKey, param)
    },
    retry: false,
  })

  return { isPaginationSetting: isLoading, paginationMutateAsync: mutateAsync }
}

export { useGetPaginationParam, useSetPaginationParam }

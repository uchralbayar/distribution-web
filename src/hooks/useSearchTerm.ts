"use client"

import { getSearchTerm, setSearchTerm } from "@/lib/local-storage"
import { useMutation, useQuery } from "@tanstack/react-query"

const useGetSearchTerm = (key: string) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: [key],
    queryFn: async () => {
      return getSearchTerm(key)
    },
    retry: false,
  })

  return { filterSearch: data!, isLoading, refetch }
}

const useSetSearchTerm = (key: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: [key],
    mutationFn: async (value: string) => {
      setSearchTerm(key, value)
    },
    retry: false,
  })

  return { isChanging: isLoading, mutateAsync }
}

export { useGetSearchTerm, useSetSearchTerm }

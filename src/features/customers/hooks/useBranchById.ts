"use client"

import { getBranchById } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useBranchById = (id: string, addressId: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["branch", id],
    queryFn: async () => {
      return await getBranchById(id, addressId)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useBranchById

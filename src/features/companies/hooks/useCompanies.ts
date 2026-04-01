"use client"

import { getCompanies } from "../companies-apis"
import { useQuery } from "@tanstack/react-query"

const useCompanies = (isIncludeDeleted?: boolean) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-companies"],
    queryFn: async () => {
      return await getCompanies(isIncludeDeleted || false)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useCompanies

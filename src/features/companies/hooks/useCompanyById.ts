"use client"

import { getCompanyById } from "../companies-apis"
import { useQuery } from "@tanstack/react-query"

const useCompanyById = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-company-by-id", id],
    queryFn: () => getCompanyById(id),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any }
}

export default useCompanyById

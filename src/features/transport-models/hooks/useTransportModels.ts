"use client"

import { getTransportModels } from "../transport-models-apis"
import { useQuery } from "@tanstack/react-query"

const useTransportModels = (isIncludeDeleted?: boolean) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-transport-models"],
    queryFn: async () => {
      return await getTransportModels(isIncludeDeleted || false)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useTransportModels

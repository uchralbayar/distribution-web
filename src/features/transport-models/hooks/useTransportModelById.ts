"use client"

import { getTransportModelById } from "../transport-models-apis"
import { useQuery } from "@tanstack/react-query"

export const useTransportModelById = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-transport-model-by-id", id],
    queryFn: () => getTransportModelById(id),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any }
}

export default useTransportModelById

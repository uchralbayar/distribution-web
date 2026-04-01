"use client"

import { getReturnReasonTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetReturnReasonTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-return-reason-types"],
    queryFn: async () => {
      return await getReturnReasonTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetReturnReasonTypes

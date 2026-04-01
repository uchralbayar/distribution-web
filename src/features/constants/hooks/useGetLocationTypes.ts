"use client"

import { getLocationTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetLocationTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-location-types"],
    queryFn: async () => {
      return await getLocationTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetLocationTypes

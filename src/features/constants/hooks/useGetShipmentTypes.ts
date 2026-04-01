"use client"

import { getShipmentTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetShipmentTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-shipment-types"],
    queryFn: async () => {
      return await getShipmentTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetShipmentTypes

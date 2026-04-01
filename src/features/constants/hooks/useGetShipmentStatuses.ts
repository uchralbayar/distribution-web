"use client"

import { getShipmentStatuses } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetShipmentStatuses = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-shipment-statuses"],
    queryFn: async () => {
      return await getShipmentStatuses()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetShipmentStatuses

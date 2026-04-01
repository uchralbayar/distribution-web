"use client"

import { getRefundsByShipment } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetRefundsByShipment = (shipmentId: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-refunds-by-shipment", shipmentId],
    queryFn: async () => {
      return await getRefundsByShipment(shipmentId)
    },
    retry: false,
  })

  return { refunds: data ?? [], isLoading, error: error as any, refetch }
}

export default useGetRefundsByShipment

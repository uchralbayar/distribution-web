"use client"

import { transportOrderCreateShipment } from "../apis"
import { ITransportOrderCreateShipmentRequest } from "../types/Requests/ITransportOrderCreateShipmentRequest"
import { useMutation } from "@tanstack/react-query"

const useTransportOrderCreateShipment = (id: string) => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["transport-order-create-shipment"],
    mutationFn: async (request: ITransportOrderCreateShipmentRequest) => {
      return await transportOrderCreateShipment(id, request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useTransportOrderCreateShipment

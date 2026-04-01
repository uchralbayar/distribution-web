"use client"

import { DeliveriesRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const sendMessage = async (id: string) => {
  return await api.put(DeliveriesRoutes.sendMessage(id))
}

const useSendMessageDelivery = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["send-message-delivery", id],
    mutationFn: async () => {
      return await sendMessage(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useSendMessageDelivery

"use client"

import { DeliveriesRoutes } from "../../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const sendMessage = async (id: string, phone: string) =>
  phone === ""
    ? api.put(DeliveriesRoutes.sendMessage(id))
    : api.put(DeliveriesRoutes.sendMessageWithPhone(id), { phone })

const useSendMessage = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["send-message-delivery", id],
    mutationFn: async (phone: string) => {
      return await sendMessage(id, phone)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export default useSendMessage

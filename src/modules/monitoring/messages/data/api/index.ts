import { GetMessagesRequest } from "../contracts/GetMessagesRequest"
import { MessageResponse } from "../contracts/MessageResponse"
import { routes } from "./routes"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

export const MessagesApi = {
  getInboxMessages: async (request: GetMessagesRequest) => {
    const { data } = await api.get<PagedData<MessageResponse>>(routes.getInboxMessages(), {
      params: request,
    })
    return data
  },

  getOutboxMessages: async (request: GetMessagesRequest) => {
    const { data } = await api.get<PagedData<MessageResponse>>(routes.getOutboxMessages(), {
      params: request,
    })
    return data
  },

  reprocessInboxMessage: async (id: string, module: number) =>
    await api.put(routes.reprocessInboxMessage(id), { module }),

  reprocessOutboxMessage: async (id: string, module: number) =>
    await api.put(routes.reprocessOutboxMessage(id), { module }),
}

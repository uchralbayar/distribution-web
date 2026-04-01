import { MessagesApi } from "../../api"
import { GetMessagesRequest } from "../../contracts/GetMessagesRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetOutboxMessages(request: GetMessagesRequest) {
  return useQuery({
    queryKey: keys.outboxList(request),
    queryFn: async () => await MessagesApi.getOutboxMessages(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

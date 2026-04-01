import { MessagesApi } from "../../api"
import { GetMessagesRequest } from "../../contracts/GetMessagesRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetInboxMessages(request: GetMessagesRequest) {
  return useQuery({
    queryKey: keys.inboxList(request),
    queryFn: async () => await MessagesApi.getInboxMessages(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

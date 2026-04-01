import { UsersApi } from "../../api"
import { GetUsersRequest } from "../../contracts/GetUsersRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetUsers(request: GetUsersRequest) {
  return useQuery({
    queryKey: keys.list(request),
    queryFn: async () => await UsersApi.get(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

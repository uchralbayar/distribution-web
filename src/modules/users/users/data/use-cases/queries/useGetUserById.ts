import { UsersApi } from "../../api"
import { keys } from "./keys"
import { useQuery } from "@tanstack/react-query"

export function useGetUserById(id: string, enabled: boolean = false) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () => await UsersApi.getById(id),
    enabled,
    staleTime: 60_000,
    retry: false,
  })
}

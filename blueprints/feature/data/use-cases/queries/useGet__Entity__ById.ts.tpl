import { __Entities__Api } from "../../api"
import { keys } from "./keys"
import { useQuery } from "@tanstack/react-query"

export function useGet__Entity__ById(id: string, enabled?: boolean) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () => await __Entities__Api.getById(id),
    enabled,
    staleTime: 60_000,
    retry: false,
  })
}


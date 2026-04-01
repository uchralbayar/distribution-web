import { __Entities__Api } from "../../api"
import { Get__Entity__sRequest } from "../../contracts/Get__Entity__sRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGet__Entity__s(request: Get__Entity__sRequest) {
  return useQuery({
    queryKey: keys.list(request),
    queryFn: async () => await __Entities__Api.get(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}


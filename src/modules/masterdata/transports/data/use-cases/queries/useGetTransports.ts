import { TransportsApi } from "../../api"
import { GetTransportsRequest } from "../../contracts/GetTransportsRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetTransports(request: GetTransportsRequest) {
  return useQuery({
    queryKey: keys.list(request),
    queryFn: async () => await TransportsApi.get(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

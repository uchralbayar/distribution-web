import { DivisionsApi } from "../../api"
import { GetDivisionsRequest } from "../../contracts/GetDivisionsRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetDivisions(request: GetDivisionsRequest) {
  return useQuery({
    queryKey: keys.list(request),
    queryFn: async () => await DivisionsApi.get(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

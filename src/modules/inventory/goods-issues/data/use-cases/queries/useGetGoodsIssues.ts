import { GoodsIssuesApi } from "../../api"
import { GetGoodsIssuesRequest } from "../../contracts/GetGoodsIssuesRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetGoodsIssues(request: GetGoodsIssuesRequest) {
  return useQuery({
    queryKey: keys.list(request),
    queryFn: async () => await GoodsIssuesApi.get(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

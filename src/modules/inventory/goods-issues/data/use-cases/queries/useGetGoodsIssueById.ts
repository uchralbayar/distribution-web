import { GoodsIssuesApi } from "../../api"
import { keys } from "./keys"
import { useQuery } from "@tanstack/react-query"

export function useGetGoodsIssueById(id: string, enabled: boolean = false) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () => await GoodsIssuesApi.getById(id),
    enabled,
    staleTime: 60_000,
    retry: false,
  })
}

import { GoodsIssuesApi } from "../../api"
import { GetGoodsIssuesRequest } from "../../contracts/GetGoodsIssuesRequest"
import { useMutation } from "@tanstack/react-query"

export function usePrintGoodsIssues(request: GetGoodsIssuesRequest) {
  return useMutation({
    mutationKey: ["print-goods-issues", request],
    mutationFn: async () => await GoodsIssuesApi.print(request),
    retry: false,
  })
}

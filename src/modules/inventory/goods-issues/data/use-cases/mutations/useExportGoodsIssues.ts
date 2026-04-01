import { GoodsIssuesApi } from "../../api"
import { GetGoodsIssuesRequest } from "../../contracts/GetGoodsIssuesRequest"
import { useMutation } from "@tanstack/react-query"

export function useExportGoodsIssues(request: GetGoodsIssuesRequest) {
  return useMutation({
    mutationKey: ["export-goods-issues", request],
    mutationFn: async () => await GoodsIssuesApi.export(request),
    retry: false,
  })
}

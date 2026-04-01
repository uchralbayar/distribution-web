import { GoodsIssuesApi } from "../../api"
import { useMutation } from "@tanstack/react-query"

export function usePrintGoodsIssueById(id: string) {
  return useMutation({
    mutationKey: ["print-goods-issues", id],
    mutationFn: async () => await GoodsIssuesApi.printById(id),
    retry: false,
  })
}

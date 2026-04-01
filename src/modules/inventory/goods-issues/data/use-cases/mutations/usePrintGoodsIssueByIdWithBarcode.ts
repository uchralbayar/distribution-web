import { GoodsIssuesApi } from "../../api"
import { useMutation } from "@tanstack/react-query"

export function usePrintGoodsIssueByIdWithBarcode(id: string) {
  return useMutation({
    mutationKey: ["print-goods-issues", id, "barcode"],
    mutationFn: async () => await GoodsIssuesApi.printByIdWithBarcode(id),
    retry: false,
  })
}

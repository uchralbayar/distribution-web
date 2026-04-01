import { type GetGoodsIssuesRequest } from "../../contracts/GetGoodsIssuesRequest"

export const keys = {
  all: ["goods-issues"] as const,
  list: (request: GetGoodsIssuesRequest) => ["goods-issues", request] as const,
  print: (request: GetGoodsIssuesRequest) => ["goods-issues", request, "print"] as const,
  export: (request: GetGoodsIssuesRequest) => ["goods-issues", request, "export"] as const,
  detail: (id: string) => ["goods-issues", id] as const,
}

import { IRefundSummaryResponse } from "./RefundSummaryResponse"

export type PagedRefundSummaries = {
  items: IRefundSummaryResponse[]
  page: number
  pageSize: number
  totalCount: number
  pageCount: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  minItemRowNumber: number
  maxItemRowNumber: number
  itemCount: number
  totalVolume: number
  totalWeight: number
}

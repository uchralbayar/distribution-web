import { TransportOrderSummary } from "./TransportOrderSummary"

export type PagedTransportOrderSummaries = {
  items: TransportOrderSummary[]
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

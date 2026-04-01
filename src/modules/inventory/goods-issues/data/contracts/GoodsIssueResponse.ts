import { LineItemResponse } from "./LineItemResponse"
import { PreparedGoodResponse } from "./PreparedGoodResponse"
import { StateChangeLogResponse } from "@/components/state-change-logs/state-change-log-schema"

export type GoodsIssueResponse = {
  id: string
  number: string
  date: string
  fromStorageId: string
  fromStorageCode: string
  fromStorageName: string
  goodsPreparerId: string
  goodsPreparerName: string
  vendorId: string | null
  vendorCode: string | null
  vendorName: string | null
  orderId: string
  orderNumber: string
  orderType: {
    id: number
    name: string
    description: string
  }
  orderCreatedByStorageId: string
  orderCreatedByStorageCode: string
  orderCreatedByStorageName: string
  status: {
    id: number
    name: string
    description: string
  }
  packingProgress: number
  deliveryProgress: number
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  preparedBy: string | null
  preparedOn: string | null
  lineItems: LineItemResponse[]
  preparedGoods: PreparedGoodResponse[]
  statusChanges: StateChangeLogResponse[]
}

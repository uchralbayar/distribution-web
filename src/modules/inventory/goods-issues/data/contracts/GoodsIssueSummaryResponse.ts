export type GoodsIssueSummaryResponse = {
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
  movementType: {
    id: number
    name: string
    description: string
  } | null
  orderCreatedByStorageId: string
  orderCreatedByStorageCode: string
  orderCreatedByStorageName: string
  customerAddress: string
  isPreparedImmediately: boolean
  isNightDelivery: boolean
  status: {
    id: number
    name: string
    description: string
  }
  packingProgress: number
  deliveryProgress: number
  skuCount: number
  totalQuantity: number
  totalPreparedQuantity: number
  brandNames: string
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  preparedBy: string | null
  preparedOn: string | null
}

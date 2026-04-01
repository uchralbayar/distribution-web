export type OrderSummaryResponse = {
  id: string
  number: string
  date: string
  type: {
    id: number
    name: string
    description: string
  }
  movementType: {
    id: number
    name: string
    description: string
  }
  priority: {
    id: number
    name: string
    description: string
  }
  customerId: string | null
  customerCode: string | null
  customerName: string
  customerPhones: string[]
  customerAddress: string
  customerNote: string | null
  fromStorages: string[]
  resource1: string | null
  resource2: string | null
  resource3: string | null
  externalId: string | null
  isPreparedImmediately: boolean
  preparationProgress: number
  deliveryProgress: number
  status: {
    id: number
    name: string
    description: string
  }
  createdByStorageId: string
  createdByStorageCode: string
  createdByStorageName: string
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  deletedReasonType: {
    id: number
    name: string
    description: string
  } | null
  deletedReasonNote: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
  skuCount: number
  totalQuantity: number
}

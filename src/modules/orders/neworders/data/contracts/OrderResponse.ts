export type OrderResponse = {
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
  customerPointId: string | null
  customerCode: string | null
  customerName: string
  customerPhones: string[]
  customerAddress: {
    aimagId: string
    soumId: string
    bagId: string
    detail: string
  }
  customerAddressDescription: string | null
  customerNote: string | null
  resource1: string | null
  resource2: string | null
  resource3: string | null
  externalId: string | null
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
}

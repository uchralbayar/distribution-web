type base = {
  date: Date
  priority: number
  createdByStorageId: string
}

type address = base & {
  customerName: string
  customerPhones: string[]
  customerAddress: {
    aimagId: string
    soumId: string
    bagId: string
    detail: string
  }
  customerNote?: string | null
}

type channel = base & {
  customerId: string
  customerPointId?: string | null
  customerNote?: string | null
}

type movement = base & {
  movementType: number
}

export type CreateOrderRequest = address | channel | movement

export type CreateMovementOrderRequest = {
  date: Date
  type: number
  priority: number
  resource1?: string | null
  resource2?: string | null
  resource3?: string | null
  createdByStorageId: string
}

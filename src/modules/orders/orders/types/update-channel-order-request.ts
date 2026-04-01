export type UpdateChannelOrderRequest = {
  date: Date
  priority: number
  customerId: string
  customerPointId?: string | null
  customerNote?: string | null
  resource1?: string | null
  resource2?: string | null
  resource3?: string | null
  createdByStorageId: string
}

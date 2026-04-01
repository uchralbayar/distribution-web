export type CreateChannelOrderRequest = {
  date: Date
  priority: number
  customerId: string
  customerPointId?: string | null
  customerNote?: string | null
  createdByStorageId: string
}

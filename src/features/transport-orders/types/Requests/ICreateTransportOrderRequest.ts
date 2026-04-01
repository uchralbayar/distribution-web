export interface ICreateTransportOrderRequest {
  volume: number
  weight: number
  date: string
  fromAddress?: string
  toAddress?: string
  significance: string
  orderType: string
}

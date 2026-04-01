export interface IUpdateTransportOrderRequest {
  weight: number
  volume: number
  date: string
  fromAddress: string
  toAddress: string
  significance: string
  orderType: string
}

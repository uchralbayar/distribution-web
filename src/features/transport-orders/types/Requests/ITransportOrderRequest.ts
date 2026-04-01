export interface ITransportOrderRequest {
  weight: number
  volume: number
  date: string
  isToDivision: boolean
  fromAddress: string
  toAddress: string
  significance: string
  fromDivisions: string[]
  toDivisions: string[]
}

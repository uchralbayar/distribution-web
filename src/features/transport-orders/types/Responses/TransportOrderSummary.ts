export type TransportOrderSummary = {
  id: string
  date: string
  isCanceled: number
  weight: number
  volume: number
  fromAddress: string
  toAddress: string
  significance: number
  significanceDescription: string
  orderType: number
  statusDescription: string
  employeeName: string
  divisionName: string
}

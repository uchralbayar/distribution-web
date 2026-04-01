import { IDivision } from "@/features/divisions/division-list/division"

export interface ITransportOrderResponse {
  id: string
  date: string
  weight: number
  volume: number
  fromAddress: string
  toAddress: string
  significance: string
  significanceDescription: string
  orderType: string
  statusDescription: string
  createdBy: string
  division: IDivision
  shipments: any[]
}

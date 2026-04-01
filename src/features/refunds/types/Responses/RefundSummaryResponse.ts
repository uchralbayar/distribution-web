import { IDateResponse } from "@/features/common/types/IDateResponse"
import { IConstantResponse } from "@/features/constants/types/IConstantResponse"

export type IRefundSummaryResponse = {
  id: string
  number: number
  date: IDateResponse
  name: string
  address: string
  phones: string[]
  note: number
  shipment?: { id: string; number: string }
  status: IConstantResponse
  externalId?: string
  createdBy?: string
  createdAt?: string
  updatedBy?: string
  updatedAt?: string
  totalQuantity: number
}

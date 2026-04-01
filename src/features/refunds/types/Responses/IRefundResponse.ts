import { IRefundItemResponse } from "./IRefundItemResponse"
import { IConstantResponse } from "@/features/constants/types/IConstantResponse"

export interface IRefundResponse {
  id: string
  date: string
  name: string
  address: string
  phones: string[]
  note: string
  status: IConstantResponse
  items: IRefundItemResponse[]
  createdBy: string
  createdAt: string
  updatedBy: string
  updatedAt: string
}

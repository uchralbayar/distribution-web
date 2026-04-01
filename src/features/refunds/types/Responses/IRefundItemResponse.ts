import { IDivision } from "@/features/divisions/division-list/division"
import { IStoreman } from "@/features/storemans/types/storeman"

export interface IRefundItemResponse {
  id: string
  product?: { sku: string; name: string; volume: number; weight: number }
  warehouse?: IDivision
  goodsPreparer?: IStoreman
  barcode: string
  quantity: number
  preparedQuantity: number
  preparedCommentType: number
  preparedCommentTypeDescription: string
  deliveredQuantity: number
  returnQuantity: number
  returnReasonType: string
  returnReasonTypeDescription: string
  returnChangedReasonType: string
  returnChangedReasonTypeDescription: string
  isExternal: boolean
  toDivision?: { id: string; name: string }
}

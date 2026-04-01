export type BarcodeSummaryResponse = {
  id: string
  name: string | null
  productId: string
  productSku: string
  productName: string
  quantity: number
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
}

export type ProductSummaryResponse = {
  id: string
  sku: string
  name: string
  groupId: string | null
  groupName: string | null
  categoryId: string | null
  categoryName: string | null
  brandId: string | null
  brandCode: string | null
  brandName: string | null
  vendorId: string | null
  vendorCode: string | null
  vendorName: string | null
  volume: number
  weight: number
  quantityInBox: number
  property1: string | null
  property2: string | null
  isActive: boolean
  byIntegration: boolean
  barcodes: string | null
  createdBy: string
  createdOn: string
  modifiedBy: string | null
  modifiedOn: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedOn: string | null
}

export type BrandSummaryResponse = {
  id: string
  code: string
  name: string
  isActive: boolean
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
  deletedBy?: string
  deletedOn?: string
}

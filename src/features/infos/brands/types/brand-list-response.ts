import { IAntTreeData } from "@/types/ant-data-types"

export type BrandListResponse = IAntTreeData<BrandListResponse> & {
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

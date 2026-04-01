import { IAntTreeData } from "@/types/ant-data-types"

export type ProductGroupListResponse = IAntTreeData<ProductGroupListResponse> & {
  id: string
  name: string
  createdBy: string
  createdOn: string
  modifiedBy?: string
  modifiedOn?: string
  isDeleted: boolean
  deletedBy?: string
  deletedOn?: string
}

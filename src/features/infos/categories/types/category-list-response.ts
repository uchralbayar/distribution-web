import { IAntTreeData } from "@/types/ant-data-types"

export type CategoryListResponse = IAntTreeData<CategoryListResponse> & {
  id: string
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

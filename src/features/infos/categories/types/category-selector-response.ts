import { IAntTreeData } from "@/types/ant-data-types"

export type CategorySelectorResponse = IAntTreeData<CategorySelectorResponse> & {
  id: string
  name: string
}

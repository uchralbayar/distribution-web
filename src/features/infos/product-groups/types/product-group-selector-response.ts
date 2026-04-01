import { IAntTreeData } from "@/types/ant-data-types"

export type ProductGroupSelectorResponse = IAntTreeData<ProductGroupSelectorResponse> & {
  id: string
  name: string
}

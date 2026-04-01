import { IAntTreeData } from "@/types/ant-data-types"

export type BrandSelectorResponse = IAntTreeData<BrandSelectorResponse> & {
  id: string
  code: string
  name: string
}

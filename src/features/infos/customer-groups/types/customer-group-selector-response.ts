import { IAntTreeData } from "@/types/ant-data-types"

export type CustomerGroupSelectorResponse = IAntTreeData<CustomerGroupSelectorResponse> & {
  id: string
  name: string
}

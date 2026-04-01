import { BaseOption, LookupAdapter } from "@/components/lookup"
import warehouseApi from "@/lib/warehouse-api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const OrderTypeAdapter: LookupAdapter<ConstantOption> = {
  key: "OrderType",
  title: "Төрөл",
  initialSkeletonRowCount: 3,

  async getPage() {
    const { data } = await warehouseApi.get<ConstantOption[]>("/orders/constants/OrderType")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await warehouseApi.post<ConstantOption[]>("/orders/constants/OrderType", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const GoodsReceiptStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "GoodsReceiptStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 3,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/inventory/constants/GoodsReceiptStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/inventory/constants/GoodsReceiptStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const GoodsIssueStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "GoodsIssueStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 5,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/inventory/constants/GoodsIssueStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/inventory/constants/GoodsIssueStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

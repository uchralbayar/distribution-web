import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const DistributeStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "DistributeStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 8,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/shipping/constants/DistributeStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/shipping/constants/DistributeStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

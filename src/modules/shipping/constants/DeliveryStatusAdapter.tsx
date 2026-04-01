import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const DeliveryStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "DeliveryStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 5,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/shipping/constants/DeliveryStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/shipping/constants/DeliveryStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

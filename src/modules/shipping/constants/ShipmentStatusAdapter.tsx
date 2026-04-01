import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const ShipmentStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "ShipmentStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 4,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/shipping/constants/ShipmentStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/shipping/constants/ShipmentStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

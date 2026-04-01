import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const CalculationStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "CalculationStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 4,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/calculations/constants/CalculationStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/calculations/constants/CalculationStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

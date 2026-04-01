import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const InvoiceStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "InvoiceStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 5,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/calculations/constants/InvoiceStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/calculations/constants/InvoiceStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

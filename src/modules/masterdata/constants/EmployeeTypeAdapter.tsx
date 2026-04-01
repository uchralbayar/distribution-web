import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const EmployeeTypeAdapter: LookupAdapter<ConstantOption> = {
  key: "EmployeeType",
  title: "Ажилтны төрөл",
  initialSkeletonRowCount: 4,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/master-data/constants/EmployeeType")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/master-data/constants/EmployeeType", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

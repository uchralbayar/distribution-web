import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const RoleAdapter: LookupAdapter<ConstantOption> = {
  key: "Roles",
  title: "Эрх",
  initialSkeletonRowCount: 10,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/roles/lookup")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/roles/lookup", { ids })
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const PackageStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "PackageStatus",
  title: "Төлөв",
  initialSkeletonRowCount: 8,

  async getPage() {
    const { data } = await api.get<ConstantOption[]>("/packing/constants/PackageStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await api.post<ConstantOption[]>("/packing/constants/PackageStatus", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

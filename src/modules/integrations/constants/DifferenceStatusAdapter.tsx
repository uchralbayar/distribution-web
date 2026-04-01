import { BaseOption, LookupAdapter } from "@/components/lookup"
import warehouseApi from "@/lib/warehouse-api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const DifferenceStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "DifferenceStatus",
  title: "Зөрүү төлөв",
  initialSkeletonRowCount: 4,

  async getPage() {
    const { data } = await warehouseApi.get<ConstantOption[]>(
      "/integrations/out/constants/DifferenceStatus"
    )
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await warehouseApi.post<ConstantOption[]>(
      "/integrations/out/constants/DifferenceStatus",
      ids
    )
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

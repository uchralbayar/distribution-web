import { BaseOption, LookupAdapter } from "@/components/lookup"
import warehouseApi from "@/lib/warehouse-api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const RetrieveStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "RetrieveStatus",
  title: "Татах төлөв",
  initialSkeletonRowCount: 4,

  async getPage() {
    const { data } = await warehouseApi.get<ConstantOption[]>("/integrations/out/constants/RetrieveStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await warehouseApi.post<ConstantOption[]>(
      "/integrations/out/constants/RetrieveStatus",
      ids
    )
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

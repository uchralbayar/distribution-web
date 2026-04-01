import { BaseOption, LookupAdapter } from "@/components/lookup"
import warehouseApi from "@/lib/warehouse-api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const SendStatusAdapter: LookupAdapter<ConstantOption> = {
  key: "SendStatus",
  title: "Илгээх төлөв",
  initialSkeletonRowCount: 5,

  async getPage() {
    const { data } = await warehouseApi.get<ConstantOption[]>("/integrations/out/constants/SendStatus")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await warehouseApi.post<ConstantOption[]>(
      "/integrations/out/constants/SendStatus",
      ids
    )
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

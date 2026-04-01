import { BaseOption, LookupAdapter } from "@/components/lookup"
import warehouseApi from "@/lib/warehouse-api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

export const DeleteReasonTypeAdapter: LookupAdapter<ConstantOption> = {
  key: "DeleteReasonType",
  title: "Устгасан шалтгаан",
  initialSkeletonRowCount: 5,

  async getPage() {
    const { data } = await warehouseApi.get<ConstantOption[]>("/orders/constants/DeleteReasonType")
    return {
      items: data.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const { data } = await warehouseApi.post<ConstantOption[]>("/orders/constants/DeleteReasonType", ids)
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

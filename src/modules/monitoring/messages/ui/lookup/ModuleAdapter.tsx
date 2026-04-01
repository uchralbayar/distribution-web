import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ConstantOption = BaseOption<number> & {
  name: string
  description: string
}

const modules = [
  { id: 0, name: "IntegrationsIn", description: "Интеграцийн оролт" },
  { id: 1, name: "MasterData", description: "Мастер дата" },
  { id: 2, name: "Users", description: "Хэрэглэгч" },
  { id: 3, name: "Orders", description: "Захиалга" },
  { id: 4, name: "Inventory", description: "Бараа материал" },
  { id: 5, name: "Packing", description: "Пакеж" },
  { id: 6, name: "Shipping", description: "Түгээлт" },
  { id: 7, name: "Calculations", description: "Тооцоолол" },
  { id: 8, name: "IntegrationsOut", description: "Интеграцийн гаралт" },
]

export const ModuleAdapter: LookupAdapter<ConstantOption> = {
  key: "Module",
  title: "Module",
  initialSkeletonRowCount: 9,

  async getPage() {
    return {
      items: modules.map((item) => ({ ...item, label: item.description })),
    }
  },

  async getByIds(ids) {
    const data = modules.filter((x) => ids.includes(x.id))
    return data.map((item) => ({ ...item, label: item.description }))
  },
}

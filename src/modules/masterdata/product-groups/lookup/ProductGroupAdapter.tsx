import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ProductGroupOption = BaseOption & {
  name: string
  childrenCount: number
}

export const ProductGroupAdapter: LookupAdapter<ProductGroupOption> = {
  key: "product-groups",
  title: "Барааны бүлэг",

  async getPage({ searchTerm, parentId }) {
    const { data } = await api.get<ProductGroupOption[]>("/product-groups/lookup", {
      params: { search_term: searchTerm || "", parent_id: parentId || "" },
    })
    return { items: data.map((item) => ({ ...item, label: item.name })) }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<ProductGroupOption[]>("/product-groups/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: item.name }))
  },

  hasChildren: (item) => item.childrenCount > 0,
  getChildrenCount: (item) => item.childrenCount,
}

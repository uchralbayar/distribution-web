import { BaseOption, LookupAdapter } from "@/components/lookup"
import api from "@/lib/api"

type ProductCategoryOption = BaseOption & {
  name: string
  childrenCount: number
}

export const ProductCategoryAdapter: LookupAdapter<ProductCategoryOption> = {
  key: "product-categories",
  title: "Барааны ангилал",

  async getPage({ searchTerm, parentId }) {
    const { data } = await api.get<ProductCategoryOption[]>("/product-categories/lookup", {
      params: { search_term: searchTerm || "", parent_id: parentId || "" },
    })
    return { items: data.map((item) => ({ ...item, label: item.name })) }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<ProductCategoryOption[]>("/product-categories/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: item.name }))
  },

  hasChildren: (item) => item.childrenCount > 0,
  getChildrenCount: (item) => item.childrenCount,
}

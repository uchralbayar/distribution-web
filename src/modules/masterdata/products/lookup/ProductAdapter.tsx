import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type ProductOption = BaseOption & {
  sku: string
  name: string
}

export const ProductAdapter: LookupAdapter<ProductOption> = {
  key: "products",
  title: "Бараа",
  searchByOptions: [
    { value: "sku", label: "Код" },
    { value: "name", label: "Нэр" },
  ],
  defaultSearchMatch: "equals",
  contentWidth: 400,

  async getPage({ cursor, pageSize, searchTerm, searchMatch, searchBy, extra }) {
    const { data } = await api.get<PageResult<ProductOption>>("/products/lookup", {
      params: {
        search_term: searchTerm || "",
        search_match: searchMatch || "",
        search_by: searchBy || "",
        cursor,
        page_size: pageSize,
        ...(extra ?? {}),
      },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.sku} - ${item.name}` })),
    }
  },

  async getByIds(ids, extra) {
    if (!ids?.length) return []
    const { data } = await api.post<ProductOption[]>("/products/lookup", { ids, ...(extra ?? {}) })
    return data.map((item) => ({ ...item, label: `${item.sku} - ${item.name}` }))
  },

  renderOption(opt) {
    return (
      <div className="flex items-center gap-3">
        <span className="w-28 shrink-0 truncate" title={opt.sku}>
          {opt.sku}
        </span>
        <span className="truncate" title={opt.name}>
          {opt.name}
        </span>
      </div>
    )
  },
}

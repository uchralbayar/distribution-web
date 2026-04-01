import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type BagOption = BaseOption & {
  code: string
  name: string
}

export const BagAdapter: LookupAdapter<BagOption> = {
  key: "bags",
  title: "Баг, хороо",

  async getPage({ cursor: page, pageSize, searchTerm, extra }) {
    const { data } = await api.get<PageResult<BagOption>>("/address/bags/lookup", {
      params: { search_term: searchTerm || "", cursor: page, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.code} - ${item.name}` })),
    }
  },

  async getByIds(ids, extra) {
    if (!ids?.length) return []
    const { data } = await api.post<BagOption[]>("/address/bags/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.name}` }))
  },

  renderOption(opt) {
    return (
      <div className="flex items-center gap-3">
        <span className="w-24 shrink-0 truncate" title={opt.code}>
          {opt.code}
        </span>
        <span className="truncate" title={opt.name}>
          {opt.name}
        </span>
      </div>
    )
  },
}

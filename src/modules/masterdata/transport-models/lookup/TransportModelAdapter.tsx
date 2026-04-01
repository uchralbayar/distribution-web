import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type TransportModelOption = BaseOption & {
  name: string
}

export const TransportModelAdapter: LookupAdapter<TransportModelOption> = {
  key: "transport-models",
  title: "Тээврийн загвар",

  async getPage({ cursor: page, pageSize, searchTerm, extra }) {
    const { data } = await api.get<PageResult<TransportModelOption>>("/models/lookup", {
      params: { search_term: searchTerm || "", cursor: page, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: item.name })),
    }
  },

  async getByIds(ids, extra) {
    if (!ids?.length) return []
    const { data } = await api.post<TransportModelOption[]>("/models/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: item.name }))
  },
}

import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type TransportOption = BaseOption & {
  number: string
  modelName: string
  driverCode: string
  driverName: string
}

export const TransportAdapter: LookupAdapter<TransportOption> = {
  key: "transports",
  title: "Тээврийн хэрэгсэл",
  contentWidth: 500,

  async getPage({ cursor: page, pageSize, searchTerm, extra }) {
    const { data } = await api.get<PageResult<TransportOption>>("/transports/lookup", {
      params: { search_term: searchTerm || "", cursor: page, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.number} - ${item.driverName}` })),
    }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<TransportOption[]>("/transports/lookup", { ids, ...(extra ?? {}) })
    return data.map((item) => ({ ...item, label: `${item.number} - ${item.driverName}` }))
  },

  renderOption(opt) {
    return (
      <div className="grid grid-cols-[80px,100px,1fr] items-center gap-6">
        <span className="truncate" title={opt.number}>
          {opt.number}
        </span>
        <span className="truncate" title={opt.modelName}>
          {opt.modelName}
        </span>
        <span className="truncate" title={`${opt.driverCode} - ${opt.driverName}`}>
          {`${opt.driverCode} - ${opt.driverName}`}
        </span>
      </div>
    )
  },
}

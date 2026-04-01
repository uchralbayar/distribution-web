import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type GoodsPreparerOption = BaseOption & {
  code: string
  firstName: string
  lastName: string
  divisionCode: string
  divisionName: string
}

export const GoodsPreparerAdapter: LookupAdapter<GoodsPreparerOption> = {
  key: "goods-preparers",
  title: "Бараа бэлтгэгч",
  contentWidth: 550,

  async getPage({ cursor: page, pageSize, searchTerm, extra }) {
    const { data } = await api.get<PageResult<GoodsPreparerOption>>("/goods-preparers/lookup", {
      params: { search_term: searchTerm || "", cursor: page, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.code} - ${item.firstName}` })),
    }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<GoodsPreparerOption[]>("/goods-preparers/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.firstName}` }))
  },

  renderOption(opt) {
    return (
      <div className="grid grid-cols-[100px,1fr,150px] items-center gap-6">
        <span className="truncate" title={opt.code}>
          {opt.code}
        </span>
        <span className="truncate" title={`${opt.firstName} ${opt.lastName}`}>
          {`${opt.firstName} ${opt.lastName}`}
        </span>
        <span className="truncate" title={`${opt.divisionCode} - ${opt.divisionName}`}>
          {`${opt.divisionCode} - ${opt.divisionName}`}
        </span>
      </div>
    )
  },
}

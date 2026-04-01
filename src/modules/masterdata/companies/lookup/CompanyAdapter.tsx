import { CompaniesRoutes } from "../api-routes"
import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type CompanyOption = BaseOption & {
  code: string
  name: string
}

export const CompanyAdapter: LookupAdapter<CompanyOption> = {
  key: "companies",
  title: "Компани",

  async getPage({ cursor: page, pageSize, searchTerm, extra }) {
    const { data } = await api.get<PageResult<CompanyOption>>(CompaniesRoutes.lookup.page(), {
      params: { search_term: searchTerm || "", cursor: page, page_size: pageSize, ...(extra ?? {}) },
    })
    return {
      ...data,
      items: data.items.map((item) => ({ ...item, label: `${item.code} - ${item.name}` })),
    }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<CompanyOption[]>(CompaniesRoutes.lookup.byIds(), {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.name}` }))
  },

  renderOption(opt) {
    return (
      <div className="flex items-center gap-4">
        <span className="w-16 shrink-0 truncate" title={opt.code}>
          {opt.code}
        </span>
        <span className="truncate" title={opt.name}>
          {opt.name}
        </span>
      </div>
    )
  },
}

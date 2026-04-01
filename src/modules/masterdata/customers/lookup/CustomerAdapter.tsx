import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type CustomerOption = BaseOption & {
  code: string
  name: string
  parentName?: string
}

export const CustomerAdapter: LookupAdapter<CustomerOption> = {
  key: "customers",
  title: "Харилцагч",
  searchByOptions: [
    { value: "code", label: "Код" },
    { value: "name", label: "Нэр" },
    { value: "parent_name", label: "Овог" },
    { value: "registry_number", label: "Регистрийн дугаар" },
    { value: "phone", label: "Утас" },
  ],
  defaultSearchMatch: "equals",

  async getPage({ cursor, pageSize, searchTerm, searchMatch, searchBy, extra }) {
    const { data } = await api.get<PageResult<CustomerOption>>("/customers/lookup", {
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
      items: data.items.map((item) => ({ ...item, label: `${item.code} - ${item.name}` })),
    }
  },

  async getByIds(ids, extra) {
    if (!ids?.length) return []
    const { data } = await api.post<CustomerOption[]>("/customers/lookup", {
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

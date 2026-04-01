import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type CustomerPointOption = BaseOption & {
  code: string
  name: string
  customerCode: string
  customerName: string
}

export const CustomerPointAdapter: LookupAdapter<CustomerPointOption> = {
  key: "customer-points",
  title: "Харилцагчийн цэг",
  contentWidth: 450,
  searchByOptions: [
    { value: "code", label: "Код" },
    { value: "name", label: "Нэр" },
    { value: "customer_code", label: "Харилцагчийн код" },
    { value: "customer_name", label: "Харилцагчийн нэр" },
  ],
  defaultSearchMatch: "equals",

  async getPage({ cursor, pageSize, searchTerm, searchMatch, searchBy, extra }) {
    const { data } = await api.get<PageResult<CustomerPointOption>>("/customer-points/lookup", {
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
    const { data } = await api.post<CustomerPointOption[]>("/customer-points/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: `${item.code} - ${item.name}` }))
  },

  renderOption(opt) {
    return (
      <div className="grid grid-cols-[50px,1fr,150px] items-center gap-6">
        <span className="truncate" title={opt.code}>
          {opt.code}
        </span>
        <span className="truncate" title={opt.name}>
          {opt.name}
        </span>
        <span className="truncate" title={`${opt.customerCode} - ${opt.customerName}`}>
          {`${opt.customerCode} - ${opt.customerName}`}
        </span>
      </div>
    )
  },
}

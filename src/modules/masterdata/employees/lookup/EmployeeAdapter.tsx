import { BaseOption, LookupAdapter, PageResult } from "@/components/lookup"
import api from "@/lib/api"

type EmployeeOption = BaseOption & {
  code: string
  firstName: string
  lastName: string
  divisionCode: string
  divisionName: string
}

export const EmployeeAdapter: LookupAdapter<EmployeeOption> = {
  key: "employees",
  title: "Ажилтан",
  contentWidth: 580,

  async getPage({ cursor, pageSize, searchTerm }) {
    const { data } = await api.get<PageResult<EmployeeOption>>("/employees/lookup", {
      params: { search_term: searchTerm || "", cursor, page_size: pageSize },
    })
    return {
      nextCursor: data.nextCursor,
      items: data.items.map((item) => ({
        ...item,
        label: `${item.firstName} ${item.lastName}`,
      })),
    }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<EmployeeOption[]>("/employees/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({
      ...item,
      label: `${item.firstName} ${item.lastName}`,
    }))
  },

  renderOption(opt) {
    return (
      <div className="grid grid-cols-[120px,1fr,150px] items-center gap-6">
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

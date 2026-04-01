import { EmployeeResponse } from "../../types/employee-response"
import { LookupEmployeeResponse } from "../../types/lookup-employee-response"
import { BaseOption, LookupAdapter } from "@/components/lookup-select"
import api from "@/lib/api"
import { CursorResponse } from "@/types/cursor-response"

export type EmployeeOption = BaseOption & {
  divisionCode: string
  divisionName: string
}

export const adapter: LookupAdapter<EmployeeOption> = {
  async getPage({ page, pageSize, searchTerm }) {
    const { data } = await api.get<CursorResponse<LookupEmployeeResponse>>("/employees/lookup", {
      params: { search_term: searchTerm || "", cursor: page, page_size: pageSize },
    })
    return {
      nextCursor: data.nextCursor,
      items: data.items.map((item) => ({
        id: item.id,
        code: item.code,
        name: `${item.firstName} ${item.lastName}`,
        divisionCode: item.divisionCode,
        divisionName: item.divisionName,
      })),
    }
  },

  async getById(id) {
    const { data } = await api.get<EmployeeResponse>(`/employees/${id}`)
    return {
      id: data.id,
      code: data.code,
      name: `${data.firstName} ${data.lastName}`,
      divisionCode: data.divisionCode,
      divisionName: data.divisionName,
    }
  },
}

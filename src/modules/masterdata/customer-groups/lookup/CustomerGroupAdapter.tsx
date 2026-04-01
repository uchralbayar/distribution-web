import { LookupAdapter, TreeOption } from "@/components/lookup"
import api from "@/lib/api"

type CustomerGroupOption = TreeOption & {
  name: string
  childrenCount: number
}

export const CustomerGroupAdapter: LookupAdapter<CustomerGroupOption> = {
  key: "customer-groups",
  title: "Харилцагчийн бүлэг",
  treable: true,
  contentWidth: 400,
  showChildrenCount: true,

  async getPage({ searchTerm, parentId }) {
    const { data } = await api.get<CustomerGroupOption[]>("/customer-groups/lookup", {
      params: { search_term: searchTerm || "", parent_id: parentId || "" },
    })
    return { items: data.map((item) => ({ ...item, label: item.name })) }
  },

  async getByIds(ids, extra) {
    const { data } = await api.post<CustomerGroupOption[]>("/customer-groups/lookup", {
      ids,
      ...(extra ?? {}),
    })
    return data.map((item) => ({ ...item, label: item.name }))
  },

  hasChildren: (item) => item.childrenCount > 0,
  getChildrenCount: (item) => item.childrenCount,
}

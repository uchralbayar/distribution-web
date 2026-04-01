import { type CustomerFilterParams } from "./components/customer-list/filters/schema"

export const CustomersKeys = {
  query: {
    all: ["customers"] as const,
    list: (params: CustomerFilterParams) => ["customers", params] as const,
    detail: (id: string) => ["customers", id] as const,
  },
  mutation: {
    create: ["create-customer"] as const,
    update: (id: string) => ["update-customer", id] as const,
    delete: (id: string) => ["delete-customer", id] as const,
  },
}

import { type CompanyFilterParams } from "./components/company-list/filters/schema"

export const CompaniesKeys = {
  query: {
    all: ["companies"] as const,
    list: (params: CompanyFilterParams) => ["companies", params] as const,
    detail: (id: string) => ["companies", id] as const,
  },
  mutation: {
    create: ["create-company"] as const,
    update: (id: string) => ["update-company", id] as const,
    delete: (id: string) => ["delete-company", id] as const,
  },
}


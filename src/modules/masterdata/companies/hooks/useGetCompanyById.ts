import { CompaniesRoutes } from "../api-routes"
import { CompaniesKeys } from "../keys"
import { CompanyResponse } from "../types/CompanyResponse"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetCompanyById(id: string) {
  return useQuery({
    queryKey: CompaniesKeys.query.detail(id),
    queryFn: async () => {
      const { data } = await api.get<CompanyResponse>(CompaniesRoutes.getById(id))
      return data
    },
    enabled: !!id,
    staleTime: 60_000,
    retry: false,
  })
}

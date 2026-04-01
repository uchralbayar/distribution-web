import { CompanyFilterParams } from "../components/company-list/filters/schema"
import { CompanySummaryResponse } from "../types/CompanySummaryResponse"
import { CompaniesRoutes } from "../api-routes"
import { CompaniesKeys } from "../keys"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetCompanies(params: CompanyFilterParams) {
  return useQuery({
    queryKey: CompaniesKeys.query.list(params),
    queryFn: async () => {
      const { data } = await api.get<PagedData<CompanySummaryResponse>>(CompaniesRoutes.get(), { params })
      return data
    },
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    retry: false,
  })
}

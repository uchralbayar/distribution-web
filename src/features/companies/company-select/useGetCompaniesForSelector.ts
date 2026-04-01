import { CompaniesRoutes } from "../companies-routes"
import { CompanySelectorFilter } from "./company-selector-filter"
import { CompanySelectorResponse } from "./company-selector-response"
import api from "@/lib/api"
import { addQueryParam } from "@/lib/filter-params"
import { useMutation } from "@tanstack/react-query"

const getCompaniesForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<CompanySelectorResponse[]>(CompaniesRoutes.getForSelector(query))
  return data
}

export const useGetCompaniesForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-companies-for-selector"],
    mutationFn: async (params: CompanySelectorFilter) => {
      var query = ""
      query = addQueryParam(query, "search_term", params.searchTerm)
      return await getCompaniesForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

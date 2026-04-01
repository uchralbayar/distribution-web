import { getForSelector } from "../apis"
import { CustomerSelectorFilter } from "./customer-selector-filter"
import { CustomerSelectorResponse } from "./customer-selector-response"
import api from "@/lib/api"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { PagedData } from "@/types/paged-data"
import { useMutation } from "@tanstack/react-query"

const getCustomersForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<CustomerSelectorResponse>>(getForSelector(query))
  return data
}

export const useGetCustomersForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-customers-for-selector"],
    mutationFn: async (params: CustomerSelectorFilter) => {
      var query = getQueryString(params, "api")
      query = addQueryParam(query, "selected_value", params.selectedValue)
      query = addQueryParam(query, "search_columns", params.searchColumns)
      return await getCustomersForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

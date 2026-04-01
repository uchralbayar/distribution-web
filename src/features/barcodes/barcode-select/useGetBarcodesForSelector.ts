import { BarcodesRoutes } from "../api-routes"
import { BarcodeSelectorFilter } from "./barcode-selector-filter"
import { BarcodeSelectorResponse } from "./barcode-selector-response"
import api from "@/lib/api"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { PagedData } from "@/types/paged-data"
import { useMutation } from "@tanstack/react-query"

const getBarcodesForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<BarcodeSelectorResponse>>(BarcodesRoutes.getForSelector(query))
  return data
}

export const useGetBarcodesForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-barcodes-for-selector"],
    mutationFn: async (params: BarcodeSelectorFilter) => {
      var query = getQueryString(params, "api")
      query = addQueryParam(query, "selected_value", params.selectedValue)
      query = addQueryParam(query, "search_columns", params.searchColumns)
      return await getBarcodesForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

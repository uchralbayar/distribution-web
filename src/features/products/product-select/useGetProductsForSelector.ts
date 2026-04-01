import { ProductsRoutes } from "../api-routes"
import { ProductSelectorFilter } from "./product-selector-filter"
import { ProductSelectorResponse } from "./product-selector-response"
import api from "@/lib/api"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { PagedData } from "@/types/paged-data"
import { useMutation } from "@tanstack/react-query"

const getProductsForSelectorAsync = async (query?: string) => {
  const { data } = await api.get<PagedData<ProductSelectorResponse>>(ProductsRoutes.getForSelector(query))
  return data
}

export const useGetProductsForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-products-for-selector"],
    mutationFn: async (params: ProductSelectorFilter) => {
      var query = getQueryString(params, "api")
      query = addQueryParam(query, "selected_value", params.selectedValue)
      query = addQueryParam(query, "search_columns", params.searchBy)
      return await getProductsForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

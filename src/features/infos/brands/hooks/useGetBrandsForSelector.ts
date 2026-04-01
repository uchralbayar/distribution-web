import { getBrandsForSelectorAsync } from "../brands-api"
import { BrandSelectorFilter } from "../types/brand-filter-request"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { useMutation } from "@tanstack/react-query"

export const useGetBrandsForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-brands-for-selector"],
    mutationFn: async (params: BrandSelectorFilter) => {
      var query = getQueryString(params, "api")
      query = addQueryParam(query, "selected_value", params.selectedValue)
      return await getBrandsForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

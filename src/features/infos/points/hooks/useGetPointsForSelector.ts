import { getPointsForSelectorAsync } from "../points-api"
import { PointSelectorFilter } from "../types/point-selector-filter"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { useMutation } from "@tanstack/react-query"

export const useGetPointsForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-points-for-selector"],
    mutationFn: async (params: PointSelectorFilter) => {
      var query = getQueryString(params, "api")
      query = addQueryParam(query, "customer_id", params.customerId)
      query = addQueryParam(query, "selected_value", params.selectedValue)
      query = addQueryParam(query, "search_columns", params.searchBy)
      return await getPointsForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

import { getLocationsForSelectorAsync } from "../locations-api"
import { LocationSelectorFilter } from "../types/location-selector-filter"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { useMutation } from "@tanstack/react-query"

export const useGetLocationsForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-locations-for-selector"],
    mutationFn: async (params: LocationSelectorFilter) => {
      var query = getQueryString(params, "api")
      query = addQueryParam(query, "selected_value", params.selectedValue)
      query = addQueryParam(query, "search_columns", params.searchBy)
      return await getLocationsForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}

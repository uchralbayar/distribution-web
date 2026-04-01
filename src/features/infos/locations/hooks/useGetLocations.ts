import { getLocationFilterQuery, LocationFilterParams } from "../components/location-list/filters/schema"
import { getLocationsAsync } from "../locations-api"
import { useQuery } from "@tanstack/react-query"

export const useGetLocations = (params: LocationFilterParams) => {
  const query = getLocationFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-locations", query],
    queryFn: () => getLocationsAsync(query),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

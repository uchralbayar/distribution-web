import { getLocationByIdAsync } from "../locations-api"
import { useQuery } from "@tanstack/react-query"

export const useGetLocationById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-location-by-id", id],
    queryFn: () => getLocationByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

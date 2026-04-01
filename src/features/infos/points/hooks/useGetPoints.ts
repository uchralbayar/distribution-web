import { getPointFilterQuery, PointFilterParams } from "../components/point-list/filters/schema"
import { getPointsAsync } from "../points-api"
import { useQuery } from "@tanstack/react-query"

export const useGetPoints = (params: PointFilterParams) => {
  const query = getPointFilterQuery(params, "api")

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-points", query],
    queryFn: () => getPointsAsync(query),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

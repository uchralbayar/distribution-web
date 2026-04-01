import { getPointByIdAsync } from "../points-api"
import { useQuery } from "@tanstack/react-query"

export const useGetPointById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-point-by-id", id],
    queryFn: () => getPointByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

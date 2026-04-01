import { getProductGroupById } from "../product-groups-api"
import { useQuery } from "@tanstack/react-query"

export const useGetProductGroupById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-product-group-by-id", id],
    queryFn: () => getProductGroupById(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}

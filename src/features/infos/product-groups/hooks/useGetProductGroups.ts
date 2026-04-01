import { getProductGroups } from "../product-groups-api"
import { useQuery } from "@tanstack/react-query"

export const useGetProductGroups = (query: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-product-groups", query],
    queryFn: () => getProductGroups(query),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

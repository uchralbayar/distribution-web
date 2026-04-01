import { getProductGroupsForSelectorAsync } from "../product-groups-api"
import { useQuery } from "@tanstack/react-query"

export const useGetProductGroupsForSelector = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-product-groups-for-selector"],
    queryFn: async () => {
      return await getProductGroupsForSelectorAsync()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any }
}
